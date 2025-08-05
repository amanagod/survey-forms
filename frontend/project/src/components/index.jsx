import { useState } from "react";
import Form from "./form";

export default function Index() {
    const [onclick, setonclick] = useState(false);
    const [survayNo, setSurvayNo] = useState();
    const [question, setquestion] = useState([
        {
            Q3: {
                type: "checkbox",
                text: "What is your education?",
                options: ["btech", "bsc", "bcom", "BA"],
            },
            Q4: {
                type: "text",
                text: "What is your name?",
            },
            Q1: {
                type: "checkbox",
                text: "What is your age?",
                options: ["18–24", "25–34", "35–44", "45+"],
            },
            Q2: {
                type: "radio",
                text: "What is your gender?",
                options: ["Male", "Female", "Non-binary", "Prefer not to say"],
            },

        },
        {
            Q1: {
                type: "text",
                text: "what is your name",
                options: ["Very satisfied", "Somewhat satisfied", "Neutral", "Dissatisfied"],
            },
            Q2: {
                type: "text",
                text: "How often do you use our product/service?",
                options: ["Daily", "Weekly", "Monthly", "Rarely"],
            },
            Q3: {
                type: "text",
                text: "How would you rate the value for money?",
                options: ["Excellent", "Good", "Fair", "Poor"],
            },
        },
    ]);

    // console.log(onclick);

    return (
        <>


            {onclick ? (
                <div className="relative h-screen w-screen bg-gray-200">
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-blue-500 p-8 rounded-lg">
                        <Form data={question[survayNo]} setonclick={setonclick} />
                    </div>
                </div>
            ) : null}
            <div className="  body  text-center p-5 bg-gray-800">
                <h1 className="flex justify-center mb-14 items-center text-5xl font-extrabold dark:text-white">
                    Project
                    <span className="bg-blue-100 text-blue-800 text-2xl font-semibold me-2 px-2.5 py-0.5 rounded-sm dark:bg-blue-200 dark:text-blue-800 ms-2">
                        beta
                    </span>
                </h1>

                <div className="card-area">


                    <div className="row flex justify-evenly md:mb-7">

                        {/* survay form1 */}
                        <button className="cursor-pointer" onClick={() => { setonclick(true); setSurvayNo(0) }}>
                            <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-700 dark:border-gray-700">
                                <svg
                                    className="w-7 h-7 text-gray-500 dark:text-gray-400 mb-3"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M18 5h-.7c.229-.467.349-.98.351-1.5a3.5 3.5 0 0 0-3.5-3.5c-1.717 0-3.215 1.2-4.331 2.481C8.4.842 6.949 0 5.5 0A3.5 3.5 0 0 0 2 3.5c.003.52.123 1.033.351 1.5H2a2 2 0 0 0-2 2v3a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V7a2 2 0 0 0-2-2ZM8.058 5H5.5a1.5 1.5 0 0 1 0-3c.9 0 2 .754 3.092 2.122-.219.337-.392.635-.534.878Zm6.1 0h-3.742c.933-1.368 2.371-3 3.739-3a1.5 1.5 0 0 1 0 3h.003ZM11 13H9v7h2v-7Zm-4 0H2v5a2 2 0 0 0 2 2h3v-7Zm6 0v7h3a2 2 0 0 0 2-2v-5h-5Z" />
                                </svg>
                                <a href="#">
                                    <h5 className="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                                        Survey 1
                                    </h5>
                                </a>
                                <p className="mb-3 font-normal text-gray-500 dark:text-gray-400">
                                    LOI: <b className="text-white">10</b>, IR:{" "}
                                    <b className="text-white">20%</b>, CPI:{" "}
                                    <b className="text-white">$300</b>
                                </p>
                                <a
                                    href="#"
                                    className="inline-flex font-medium items-center text-blue-200 hover:underline"
                                >
                                    Start
                                    <svg
                                        className="w-3 h-3 ms-2.5 rtl:rotate-[270deg]"
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 18 18"
                                    >
                                        <path
                                            stroke="currentColor"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M15 11v4.833A1.166 1.166 0 0 1 13.833 17H2.167A1.167 1.167 0 0 1 1 15.833V4.167A1.166 1.166 0 0 1 2.167 3h4.618m4.447-2H17v5.768M9.111 8.889l7.778-7.778"
                                        />
                                    </svg>
                                </a>
                            </div>
                        </button>
                        {/* survay form2 */}
                        {/* <button className="cursor-pointer" onClick={() => { setonclick(true); setSurvayNo(1) }}>
                            <div className="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-700 dark:border-gray-700">
                                <svg
                                    className="w-7 h-7 text-gray-500 dark:text-gray-400 mb-3"
                                    aria-hidden="true"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M18 5h-.7c.229-.467.349-.98.351-1.5a3.5 3.5 0 0 0-3.5-3.5c-1.717 0-3.215 1.2-4.331 2.481C8.4.842 6.949 0 5.5 0A3.5 3.5 0 0 0 
                                    2 3.5c.003.52.123 1.033.351 1.5H2a2 2 0 0 0-2 2v3a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1V7a2 2 0 0 0-2-2ZM8.058 5H5.5a1.5 1.5 0 0 1 0-3c.9 0 2 .754 3.092 2.122-.219.337-.392.635-.534.878Zm6.1 0h-3.742c.933-1.368 2.371-3 3.739-3a1.5 1.5 0 0 1 0 3h.003ZM11 13H9v7h2v-7Zm-4 0H2v5a2 2 0 0 0 2 2h3v-7Zm6 0v7h3a2 2 0 0 0 2-2v-5h-5Z" />
                                </svg>
                                <a href="#">
                                    <h5 className="mb-2 text-2xl font-semibold tracking-tight text-gray-900 dark:text-white">
                                        Survey 2
                                    </h5>
                                </a>
                                <p className="mb-3 font-normal text-gray-500 dark:text-gray-400">
                                    LOI: <b className="text-white">20</b>, IR:{" "}
                                    <b className="text-white">40%</b>, CPI:{" "}
                                    <b className="text-white">$700</b>
                                </p>
                                <a
                                    href="#"
                                    className="inline-flex font-medium items-center text-blue-200 hover:underline"
                                >
                                    Start
                                    <svg
                                        className="w-3 h-3 ms-2.5 rtl:rotate-[270deg]"
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 18 18"
                                    >
                                        <path
                                            stroke="currentColor"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M15 11v4.833A1.166 1.166 0 0 1 13.833 17H2.167A1.167 1.167 0 0 1 1 15.833V4.167A1.166 1.166 0 0 1 2.167 3h4.618m4.447-2H17v5.768M9.111 8.889l7.778-7.778"
                                        />
                                    </svg>
                                </a>
                            </div>
                        </button> */}

                    </div>


                </div>
            </div>
        </>
    );
}
