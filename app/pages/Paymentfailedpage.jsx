// import React from 'react'
import { IconX } from "@tabler/icons-react";
import WebLayout from "../layouts/WebLayout";
import Button from "../components/Button";
import { Link } from "@remix-run/react";
// import { Routespath } from "../lib/routes";
import { useOrderService } from "../services/orderService";
import { useEffect, useState } from "react";

export default function Paymentfailedpage({user, order_id}) {
  const { getOrder } = useOrderService();
  const [productId, setProductId] = useState(null);
  
  useEffect(() => {
    const fetchOrder = async () => {
      const order = await getOrder({ user, data: { orderID: order_id } });
      setProductId(order?.data?.data?.product?._id || null);
    };
    fetchOrder();
  }, []);

  return (
    <WebLayout footer={false} animate={false} bot={false} header={false}>
      <div className="bg-dark-100 min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-8">
        <div className="max-w-2xl w-full text-center mx-auto">
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-6 sm:p-8 md:p-12">
            {/* Failed Icon */}
            <div className="mb-6 sm:mb-8 flex justify-center">
              <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-red-500/20 flex items-center justify-center transform transition-transform hover:scale-105">
                <IconX className="h-8 w-8 sm:h-10 sm:w-10 text-red-500" stroke={3} />
              </div>
            </div>

            {/* Failed Message */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
              Payment Failed
            </h1>
            <p className="text-white/60 text-base sm:text-lg mb-6 sm:mb-8 px-2 sm:px-4">
              We couldn&apos;t process your payment. Please try again or contact support if the issue persists.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-2 sm:px-0">
              <Link to={`/order/${productId}`} prefetch="intent" className={`w-auto ${productId ? '' : 'pointer-events-none opacity-50'}`}>
                <Button 
                  text="Try Again" 
                  size="large"
                  className="w-full"
                />
              </Link>
              
              {/* Contact Support Button */}
              <a 
                href="mailto:jerome@jeromejoseph.com"
                className="bg-white/10 border border-white/15 backdrop-blur-md text-white py-2.5 sm:py-3 px-5 sm:px-6 rounded-full flex items-center justify-center gap-2 hover:bg-white/20 transition-all duration-300"
              >
                <span className="text-sm sm:text-base">Contact Support</span>
              </a>
            </div>

            {/* Additional Info */}
            <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10">
              <p className="text-white/40 text-xs sm:text-sm px-2">
                For immediate assistance, reach out to our support team at{" "}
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
  )
}
