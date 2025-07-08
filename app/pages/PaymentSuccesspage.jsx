import { IconCheck } from "@tabler/icons-react";
import WebLayout from "../layouts/WebLayout";
import Button from "../components/Button";
import { Link, useSearchParams } from "@remix-run/react";
import { Routespath } from "../lib/routes";
import { useOrderService } from "../services/orderService";
import { usePaymentServicing } from "../services/paymentService";
import { useEffect, useState } from "react";
import { format } from "date-fns";

export default function PaymentSuccesspage({user, order_id}) {
  const { getOrder } = useOrderService();
  const { stripePaymentStatus } = usePaymentServicing();
  const [searchParams] = useSearchParams();
  const session_id = searchParams.get('session_id');

  const [orderDetails, setOrderDetails] = useState({});

  useEffect(()=>{
    const checkstripePaymentStatus = async () => {
      const response = await stripePaymentStatus({ user, data: { order_id, session_id } });
      console.log(response);
    }

    const fetchOrder = async () => {
      const response = await getOrder({ user, data: { orderID: order_id } });
      console.log(response);
      setOrderDetails(response?.data?.data || {});
    };

    fetchOrder();

    if (session_id) {
      checkstripePaymentStatus();
    }
  },[])


  return (
    <WebLayout footer={false} animate={false} bot={false} header={false}>
      <div className="bg-dark-100 min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="max-w-2xl w-full text-center mx-auto">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 sm:p-8 md:p-12">
            {/* Success Icon */}
            <div className="mb-6 sm:mb-8 flex justify-center">
              <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-green-500/20 flex items-center justify-center transform transition-transform hover:scale-105">
                <IconCheck className="h-8 w-8 sm:h-10 sm:w-10 text-green-500" stroke={3} />
              </div>
            </div>

            {/* Success Message */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
              Payment Successful!
            </h1>
            <p className="text-white/60 text-base sm:text-md mb-6 sm:mb-8 px-2 sm:px-4">
              Thank you for your purchase. You will receive a confirmation email shortly.
            </p>

            {/* Transaction Details */}
            <div className="bg-white/5 rounded-2xl p-4 mb-8 mx-auto max-w-md">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="text-white/60 text-left">Order ID:</div>
                <div className="text-white text-right font-mono">{orderDetails?.orderId || '--'}</div>
                
                <div className="text-white/60 text-left">Transaction Date:</div>
                <div className="text-white text-right">
                  {orderDetails?.updatedAt ? format(new Date(orderDetails?.updatedAt), "MMMM d, yyyy, HH:mm") : '--'}
                </div>
                
                <div className="text-white/60 text-left">Product:</div>
                <div className="text-white text-right">
                  {orderDetails?.product ? orderDetails?.product?.title.slice(0, 50) + "..." : '--'}
                </div>
                
                <div className="text-white/60 text-left">Amount Paid:</div>
                <div className="text-white text-right font-medium">${orderDetails?.price ? orderDetails.price.toFixed(2) : '0.00'} USD</div>

                <div className="text-white/60 text-left">Payment Method:</div>
                <div className="text-white text-right capitalize">{orderDetails?.paymentMethod || '--'}</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-2 sm:px-0">
              {/* <button className="w-full sm:w-auto bg-white/10 border border-white/15 backdrop-blur-md text-white py-2.5 sm:py-3 px-5 sm:px-6 rounded-full flex items-center justify-center gap-2 hover:bg-white/20 transition-all duration-300">
                <IconDownload size={18} className="" />
                <span className="text-sm sm:text-base">Download Receipt</span>
              </button> */}
              
              <Link to={Routespath.dashboard} className="w-auto">
                <Button 
                  text="Go to Dashboard" 
                  size="large"
                  className="w-full"
                />
              </Link>
            </div>

            {/* Additional Info */}
            <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10">
              <p className="text-white/40 text-xs sm:text-sm px-2">
                Need help? Contact our support team at{" "}
                <a 
                  href="mailto:jerome@jeromejoseph.com" 
                  className="text-white/60 hover:text-white transition-colors duration-300"
                >
                  jerome@jeromejoseph.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </WebLayout>
  );
}
