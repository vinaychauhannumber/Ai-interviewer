"use client";
import React from "react";
import PricingPlan from "../_components/PricingPlan";
import { useUser } from "@clerk/nextjs";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { toast } from "sonner";

const Upgrade = () => {
  const { user } = useUser();
  const paypalClientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test";

  return (
    <PayPalScriptProvider options={{ "client-id": paypalClientId }}>
      <div className="p-5">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          <h1 className="text-center font-bold mb-5 text-red-600 text-3xl">Testing Mode</h1>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center md:gap-8">
            {PricingPlan.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:px-8 lg:p-12 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="text-center">
                    <h2 className="text-lg font-medium text-slate-900">
                      {item.duration}
                      <span className="sr-only">Plan</span>
                    </h2>

                    <p className="mt-2 sm:mt-4">
                      <strong className="text-3xl font-bold text-slate-900 sm:text-4xl">
                        {" "}
                        {item.price}${" "}
                      </strong>

                      <span className="text-sm font-medium text-slate-500">
                        / {item.duration}
                      </span>
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2">
                    <li className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-5 text-indigo-600"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                      <span className="text-slate-600 text-sm"> 10 users included </span>
                    </li>

                    <li className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-5 text-indigo-600"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                      <span className="text-slate-600 text-sm"> 2GB of storage </span>
                    </li>

                    <li className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-5 text-indigo-600"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                      <span className="text-slate-600 text-sm"> Email support </span>
                    </li>

                    <li className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.5"
                        stroke="currentColor"
                        className="size-5 text-indigo-600"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                      <span className="text-slate-600 text-sm"> Help center access </span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8">
                  <PayPalButtons
                    style={{ layout: "vertical", shape: "rect", color: "blue", label: "paypal" }}
                    createOrder={(data, actions) => {
                      return actions.order.create({
                        purchase_units: [
                          {
                            description: `${item.duration} Subscription Plan for ${user?.primaryEmailAddress?.emailAddress || "user"}`,
                            amount: {
                              value: item.price.toString(),
                            },
                          },
                        ],
                      });
                    }}
                    onApprove={(data, actions) => {
                      return actions.order.capture().then((details) => {
                        toast.success(`Subscription active! Thank you, ${details.payer.name.given_name}!`);
                      });
                    }}
                    onError={(err) => {
                      console.error("PayPal Checkout Error:", err);
                      toast.error("Checkout failed. Please try again.");
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PayPalScriptProvider>
  );
};

export default Upgrade;
