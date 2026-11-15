import { IconExclamationCircle, IconLockFilled, IconX, IconCreditCard } from "@tabler/icons-react";
import { useNavigate } from "@remix-run/react";
import WebLayout from "../layouts/WebLayout";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { PAYPAL_CLIENT_ID } from "../env";
import { useEffect, useState, useRef } from "react";
import { toast } from "sonner";
import { usePaymentServicing } from "../services/paymentService";

export default function CheckoutPage({order_id, order, user, checked}) {
	// console.log(order_id, user);
	const navigate = useNavigate();
	const { applyCoupon, getItemNow, createOrder, capturePayment, createStripePayment } = usePaymentServicing();

	const [showCoupon, setShowCoupon] = useState(false);
	const [discountCode, setDiscountCode] = useState(null);
	const [isChecked, setIsChecked] = useState(checked);
	const [totalAmount, setTotalAmount] = useState(order?.price);
	const [couponApplied, setCouponApplied] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [isStripeLoading, setIsStripeLoading] = useState(false);
	const [actualOrderId, setActualOrderId] = useState(false);

	useEffect(() => {
    const handlePageShow = (event) => {
      // Only reset if coming from bfcache (back-forward cache)
      if (event.persisted) {
        setIsChecked(false);
      }
    };

    window.addEventListener("pageshow", handlePageShow);

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, []);
  
  
  
	const initialOptions = {
		clientId: PAYPAL_CLIENT_ID,
		// Add other options as needed
	};

	const styles = {
		shape: "rect",
		layout: "vertical",
	};

	const intervalRef = useRef(null);

	useEffect(() => {
		intervalRef.current = setInterval(() => {
			console.log("Interval running...");
			if (showCoupon && discountCode == null) {
				setShowCoupon(false);
				clearInterval(intervalRef.current);
			} else {
				clearInterval(intervalRef.current);
			}
		}, 15000);
		
		return () => {
			// Always clean up on unmount or dependency change
			clearInterval(intervalRef.current);
		};
	}, [showCoupon, discountCode]);

	const onCreateOrder = async () => {
		try {
			const response = await createOrder({ data: { product_id: order_id, coupon_code: discountCode || null }, user });
			console.log(response);
			console.log(response?.data?.order_id);

			if (response?.status == 200) {
				return response?.data?.order_id;
			} else {
				return null;
			}
		} catch (error) {
			console.log(error);
			return null;
		}
	};

	const onApprove = async (req_body) => {
		try {
			if (!req_body?.orderID) { 
				toast.error("Something went wrong. Please try again.");
				throw new Error("Invalid Order ID"); 
			}
			const response = await capturePayment({ data: { orderID: req_body.orderID }});
			console.log(response, "capture_payment");
			if (response?.status == 200) {
				toast.success("Purchased successfully!");
				navigate(`/payment-success/${response?.data?.order_id}`);
			} else {
				toast.error("Something went wrong. Please try again.");
			}
		} catch (error) {
			console.log(error);
		}
	};
	
	const onError = async (req_body) => {
		try {
			if (!req_body?.orderID) { 
				toast.error("Something went wrong. Please try again.");
				throw new Error("Invalid Order ID"); 
			}
			const response = await capturePayment({ data: { orderID: req_body.orderID }});
			console.log(response, "capture_payment");
			navigate(`/payment-failed/${response?.data?.order_id}`);
		} catch (error) {
			console.log(error);
		}
	};

	const ApplyCoupon = async () => {
		try {
			const response = await applyCoupon({ data: { coupon_code: discountCode, product_id: order_id }, user });
			if (response?.status == 200) {
				toast.success("Coupon applied successfully!");
				// console.log(response?.data);
				// console.log(response?.data?.discount);
				setTotalAmount(order?.price - response?.data?.discount);
				setActualOrderId(response?.data?.order_id_actual);
				setCouponApplied(response?.data?.discount.toString() || true);
			} else {
				toast.error("Invalid coupon code. Please try again.");
				setDiscountCode(null);
				setShowCoupon(false);
			}
		} catch (error) {
			toast.error("An error occurred while applying the coupon.");
			console.log(error);
		}
	}
	
	const getItNow = async (e) => {
		e.preventDefault();
		setIsLoading(true);
		try {
			const response = await getItemNow({data: { product_id: order_id,coupon_code: discountCode || null, order_id:actualOrderId }, user });
			if (response?.status == 200) {
				toast.success("Purchased successfully!");
				navigate(`/payment-success/${response?.data?.order_id}`);
			} else {
				toast.error("Something went wrong. Please try again.");
				setDiscountCode(null);
				setShowCoupon(false);
				setCouponApplied(false);
				setTotalAmount(order?.price);
			}
			console.log(response);
		} catch (error) {
			toast.error("An error occurred while applying the coupon.");
			console.log(error);
		} finally {
			setIsLoading(false);
		}
	}

	const handleStripePayment = async () => {
		setIsStripeLoading(true);
		try {
			const response = await createStripePayment({ 
				data: { 
					product_id: order_id, 
					coupon_code: discountCode || null,
					amount: totalAmount 
				}, 
				user 
			});
			
			if (response?.status === 200 && response?.data?.checkout_url) {
				// Redirect to Stripe checkout
				window.location.href = response.data.checkout_url;
			} else {
				toast.error("Something went wrong. Please try again.");
			}
		} catch (error) {
			console.log(error);
			toast.error("Payment failed. Please try again.");
		} finally {
			setIsStripeLoading(false);
		}
	};

	return (
		<WebLayout animate={false} footer={false} bot={false} header={false} >
			<div className="min-h-screen bg-white w-full">
				<div className="flex flex-col lg:flex-row w-full">
					<div className="w-full lg:w-1/2 p-8 md:pt-12 bg-gray-50 min-h-screen relative flex flex-col">
						<button
							className="absolute top-8 left-8 p-1 flex items-center justify-center rounded-lg border border-gray-200 bg-gray-100 text-gray-500 hover:bg-gray-200 focus:outline-none"
							aria-label="Close"
							onClick={() => navigate('/dashboard')}
							// onClick={() => navigate(-1)}
						>
							<IconX size={20} />
						</button>
						{/* Centered Content */}
						<div className="mx-auto w-full max-w-md">
							<h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
							<div className="space-y-4">
								<div className="flex justify-center"><img loading="lazy" decoding="async" src={order?.imgSrc} alt={order?.title} className="rounded-lg max-h-72" /></div>
								<h1 className="font-semibold text-xl">{order?.title}</h1>
			
								<div>
									<div className="flex items-center bg-gray-50 p-4 border-b">
										<div className="flex-1">
											<div className="font-light text-gray-900">One-time payment</div>
										</div>
										<div className="font-semibold text-gray-900 ml-4">${order?.price}</div>
									</div>
			
									{showCoupon &&
									<div className="p-4 flex items-center gap-5 bg-blue-50 rounded-xl mt-3">
										<input type="text" placeholder="Discount code" className="rounded-md border border-blue-200 px-3 py-2 text-md mr-2 w-full focus:outline-1 outline-blue-600" value={discountCode} disabled={couponApplied} onChange={(e) => setDiscountCode(e.target.value)} />
										{couponApplied ? <span className="text-green-500">Applied</span> : (
											<button onClick={() => ApplyCoupon()} className="!px-4 !py-2 bg-white rounded-full font-semibold text-sm hover:bg-gray-100 hover:border hover:border-blue-500 hover:text-blue-500">Apply</button>
										)}
									</div>}
			
									{couponApplied && (
										<div className="flex items-center bg-gray-50 p-4 border-b">
											<div className="flex-1">
												<div className="font-light text-gray-900">Discounted</div>
											</div>
											<div className="font-light text-gray-600 flex items-center"><span>USD</span> <span className="font-semibold text-md ms-2">-${couponApplied}</span></div>
										</div>
									)}
									
									<div className="flex items-center bg-gray-50 p-4 border-b">
										<div className="flex-1">
											<div className="font-light text-gray-900">Total</div>
										</div>
										<div className="font-light text-gray-900 flex items-center"><span>USD</span> <span className="font-semibold text-xl ms-2">${totalAmount}</span></div>
									</div>
								</div>

								{!showCoupon &&
								<div className="text-center">
									<button onClick={()=>setShowCoupon(true)} className="underline text-blue-700 font-light">Key in your Coupon Code if you have it?</button>
								</div>
								}

								<div className="text-center text-sm">
									<p className="font-light">Need help placing your order? <a href="mailto:jerome@jeromejoseph.com" target="_blank" rel="noreferrer" className="underline text-blue-700 font-light">Contact us</a></p>
								</div>
							</div>

						</div>
					</div>
					{/* Payment Form - right side */}
					<div className="max-w-lg m-auto p-8 md:pt-12 min-h-screen flex flex-col">
						<h2 className="text-2xl font-bold text-gray-800 mb-6">Complete purchase to start learning</h2>
						<form className="space-y-5">
							<div>
								<h3 className="text-lg font-semibold text-gray-700 mb-2">Account info</h3>
								<p className="block text-lg font-medium text-blue-700 mb-1">{user?.email}</p>
							</div>
							<div className="flex items-center mt-2">
								<input type="checkbox" id="terms" className="accent-blue-700 w-5 h-5 mr-2" checked={isChecked} onChange={(e) => setIsChecked(e.target.checked)} />
								<label htmlFor="terms" className="text-sm text-gray-700">I agree to the <a href="/" target="_blank" rel="noreferrer" className="text-blue-700 underline">Terms of Use</a> and <a href="/" target="_blank" rel="noreferrer" className="text-blue-700 underline">Privacy Policy</a></label>
							</div>
							{!isChecked && (
								<div className="flex items-center gap-2 mt-3 border border-red-300 bg-red-50 text-red-700 rounded-lg px-4 py-3 text-sm">
									<IconExclamationCircle size={20} className="text-red-500" />
									{/* <span className="text-red-500">
										
										<svg xmlns="http://www.w3.org/2000/svg" className="inline-block" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/><path stroke="currentColor" strokeWidth="2" d="M12 8v4m0 4h.01"/></svg>
									</span> */}
									<span>Please accept the Terms of Use and Privacy Policy.</span>
								</div>
							)}
							{totalAmount >= 0.01 && (
								<div className="space-y-4">
									{/* PayPal Payment */}
									<PayPalScriptProvider options={initialOptions}>
										<PayPalButtons
											style={styles}
											createOrder={onCreateOrder}
											onApprove={onApprove}
											onError={onError}
											disabled={!isChecked}
											fundingSource="paypal"
										/>
									</PayPalScriptProvider>
									
									{/* Divider */}
									<div className="flex items-center gap-3">
										<div className="flex-1 border-t border-gray-300"></div>
										<span className="text-gray-500 text-sm">or</span>
										<div className="flex-1 border-t border-gray-300"></div>
									</div>
									
									{/* Stripe Payment Button */}
									<button
										onClick={handleStripePayment}
										disabled={!isChecked || isStripeLoading}
										type="button"
										className="w-full flex items-center justify-center gap-3 text-white bg-[#635BFF] disabled:opacity-50 hover:bg-[#5A54E6] font-medium rounded-lg text-sm px-5 py-3 text-center disabled:cursor-not-allowed transition-colors duration-200"
									>
										{isStripeLoading ? (
											<>
												<div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
												Processing...
											</>
										) : (
											<>
												<IconCreditCard size={20} />
												Pay with Stripe
											</>
										)}
									</button>
								</div>
							)}
							{totalAmount < 0.01 && (
								<>
									<p className="text-sm text-gray-700">Congratulations! You&apos;ve unlocked this <span className="font-medium text-blue-700">{order?.title}</span> for FREE.</p>
									<button
										onClick={(e) => getItNow(e)}
										disabled={!isChecked || isLoading}
										type="button"
										className="w-full flex items-center justify-center gap-2 text-white bg-green-600 disabled:opacity-50 hover:bg-green-700 font-medium rounded-lg text-sm px-5 py-2.5 text-center disabled:cursor-not-allowed transition-colors duration-200"
									>
										{isLoading ? (
											<>
												<div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
												Processing...
											</>
										) : (
											"Get it Now"
										)}
									</button>
								</>
							)}
							<div className="flex items-center justify-center mt-4 text-gray-500 text-sm gap-2">
								<IconLockFilled size={16} />
								All transactions are secure and encrypted
							</div>
						</form>
					</div>
				</div>
			</div>
		</WebLayout>
	)
}
