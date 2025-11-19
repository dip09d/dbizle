"use client";
import Image from "next/image";
import React from "react";
import style from "./home.module.css"

export default function HowItWorks() {
  const steps = [
    {
      title: "Sign Up",
      img: "https://beta.dbizle.com/themes/default/assets/images/signup.png",
      desc: "Create your free account in seconds. Join thousands of buyers and sellers and start exploring deals in your city today.",
    },
    {
      title: "Post Ad",
      img: "https://beta.dbizle.com/themes/default/assets/images/ad.png",
      desc: "List your product or service easily. Add clear photos, details, and price to reach the right audience instantly.",
    },
    {
      title: "Connect Fast",
      img: "https://beta.dbizle.com/themes/default/assets/images/deal.png",
      desc: "Get instant responses from interested buyers or sellers. Chat securely, negotiate offers, and build trusted connections.",
    },
    {
      title: "Deal Done",
      img: "https://beta.dbizle.com/themes/default/assets/images/connect.png",
      desc: "Meet safely, finalize your sale or purchase, and enjoy hassle-free transactions with complete peace of mind.",
    },
  ];

  return (
    <section className={`${style.how_it_works} section`}>
      <div className="container-lg">
        <div className="section-headline centered">
          <h3>How it works</h3>
        </div>

        <div className="row">
          {steps.map((step, index) => (
            <article
              key={index}
              className="col-xl-3 col-md-4 col-sm-6 col-6"
            >
              <div className="text-center">
                <Image
                  src={step.img}
                  alt={step.title}
                  width={150}
                  height={150}
                  className="img-fluid mb-3"
                />
                <h5>{step.title}</h5>
                <p>{step.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
