import { useState } from "react";
import axios from 'axios';

export default function Form({ data, setonclick }) {

  let [qno, setqno] = useState(0);
  let keys = Object.keys(data);
  let [answers, setanswers] = useState([]);

  function onnext() {                                                                         ///////Onnext 
    if (data[keys[qno]].type == "radio") {
      let latestValue1;
      const radios = document.querySelectorAll(`input[name="${data[keys[qno]].text}"]`);
      radios.forEach(element => {
        if (element.checked == true) {
          latestValue1 = { question: element.name, answer: element.value };
          setanswers((values) => {

            return [...values, { question: element.name, answer: element.value }];
          });
          element.checked = false;
        }
      });
      if (qno < keys.length - 1) {
        setqno(qno + 1);
      }

      return latestValue1;
    }

    if (data[keys[qno]].type == "text") {
      let latestValue2;
      const text = document.querySelector(`input[name="${data[keys[qno]].text}"]`);
      latestValue2 = { question: text.name, answer: text.value };
      setanswers((values) => {

        return [...values, { question: text.name, answer: text.value }];
      });
      if (qno < keys.length - 1) {
        setqno(qno + 1);
      }
      return latestValue2;
    }


    if (data[keys[qno]].type == "checkbox") {
      let latestValue3;
      let combinevalue="";
      const checkbox = document.querySelectorAll(`input[name="${data[keys[qno]].text}"]`);
            checkbox.forEach(element => {
        if (element.checked == true) {
          combinevalue=combinevalue+","+element.value;
        }
      });

      latestValue3=[...answers, { question: data[keys[qno]].text, answer: combinevalue }];
      
      setanswers((values) => {

        return [...values, { question: data[keys[qno]].text, answer: combinevalue }];
      });
     
      if (qno < keys.length - 1) {
        setqno(qno + 1);
      }
console.log(latestValue3)
      return latestValue3;
    }

  }

  async function postData() {                                                           /////////////Post Data
    let newdata = onnext();
    answers.push(newdata);
    try {

      const result = await axios.post('http://localhost:3000/add', { answers });
      console.log("data sent successfuly from frontend");


    }
    catch (error) { console.log(error); }
    setonclick(false);
  }

  let question;

  if (data[keys[qno]].type == "radio") {

    question = <>
      <h3 className=" backdrop-blur-lg">{data[keys[qno]].text}</h3>
      <input type="radio" name={data[keys[qno]].text} id="" value={data[keys[qno]].options[0]} />
      <label htmlFor={data[keys[qno]].text}>{data[keys[qno]].options[0]}</label> <br />

      <input type="radio" name={data[keys[qno]].text} id="" value={data[keys[qno]].options[1]} />
      <label htmlFor={data[keys[qno]].text}>{data[keys[qno]].options[1]}</label><br />

      <input type="radio" name={data[keys[qno]].text} id="" value={data[keys[qno]].options[2]} />
      <label htmlFor={data[keys[qno]].text}>{data[keys[qno]].options[2]}</label><br />

      <input type="radio" name={data[keys[qno]].text} id="" value={data[keys[qno]].options[3]} />
      <label htmlFor={data[keys[qno]].text}>{data[keys[qno]].options[3]}</label><br />
    </>

  }

  if (data[keys[qno]].type == "text") {
    question = <>
      <h3 className=" backdrop-blur-lg mb-3">{data[keys[qno]].text}</h3>
      <input className=" bg-white text-black mb-5 " type="text" name={data[keys[qno]].text} id="" />

    </>
  }

  if (data[keys[qno]].type == "checkbox") {

    question = <>
      <h3 className=" backdrop-blur-lg">{data[keys[qno]].text}</h3>
      <input type="checkbox" name={data[keys[qno]].text} id="" value={data[keys[qno]].options[0]} />
      <label htmlFor={data[keys[qno]].text}>{data[keys[qno]].options[0]}</label> <br />

      <input type="checkbox" name={data[keys[qno]].text} id="" value={data[keys[qno]].options[1]} />
      <label htmlFor={data[keys[qno]].text}>{data[keys[qno]].options[1]}</label><br />

      <input type="checkbox" name={data[keys[qno]].text} id="" value={data[keys[qno]].options[2]} />
      <label htmlFor={data[keys[qno]].text}>{data[keys[qno]].options[2]}</label><br />

      <input type="checkbox" name={data[keys[qno]].text} id="" value={data[keys[qno]].options[3]} />
      <label htmlFor={data[keys[qno]].text}>{data[keys[qno]].options[3]}</label><br />
    </>

  }


  return (

    <div className=" w-full max-w-sm p-4 bg-white text-white border border-gray-200 rounded-lg shadow-sm sm:p-6 dark:bg-blue-600 dark:border-blue-700">




      <form action="" method="">


        {question}




        {

          qno == keys.length - 1
            ?
            <button className="text-white bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br 
                        focus:ring-4 focus:outline-none focus:ring-purple-300 dark:focus:ring-purple-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 my-2"
              onClick={postData}> submit</button>
            :
            <div className="text-white bg-gradient-to-r from-purple-500 via-purple-600 to-purple-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none
                         focus:ring-purple-300 dark:focus:ring-purple-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 my-2" onClick={onnext}>Next</div>
        }

      </form>

    </div>
  );
}