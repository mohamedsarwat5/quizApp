import React, { useRef, useState } from "react";
import { data } from "./assets/data";

export default function App() {

  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[index]);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);

  const Option1 = useRef(null);
  const Option2 = useRef(null);
  const Option3 = useRef(null);
  const Option4 = useRef(null);
  const optionArray = [Option1, Option2, Option3, Option4];
  const [result, setResult] = useState(false);

  const checkAnswer = (e, ans) => {
    if (!lock) {
      if (question.ans === ans) {
        e.target.style.backgroundColor = "#dffff2";
        e.target.style.border = "1px solid #00d397";
        setLock(true);
        setScore(prev => prev + 1);
      } else {
        e.target.style.backgroundColor = "#ffebeb";
        e.target.style.border = "1px solid #ff4a4a";
        setLock(true);
        optionArray[question.ans - 1].current.style.backgroundColor = "#dffff2";
        optionArray[question.ans - 1].current.style.border = "1px solid #00d397";
      }
    }

  }
  const next = () => {
    if (index === data.length - 1) {
      setResult(true);
      return 0;
    }

    if (lock) {
      setIndex(prev => prev + 1);
      setQuestion(data[index + 1]);
      setLock(false);
      optionArray.map((option) => {
        option.current.style.backgroundColor = "white";
        option.current.style.border = "1px solid #cfcfcf";
        return null;
      })
    }
  }

  const reset=()=>{
    setIndex(0);
    setQuestion(data[0]);
    setLock(false);
    setScore(0);
    setResult(false);
    optionArray.map((option) => {
      option.current.style.backgroundColor = "white";
      option.current.style.border = "1px solid #cfcfcf";
      return null;
    })
  }

  return (
    <div>


      <div
        className=" lg:w-[640px] lg:px-[50px] m-auto bg-white text-[#262626] flex flex-col gap-5 rounded-md p-5">
        <h1 className="capitalize text-2xl lg:text-3xl font-medium text-center  ">
          quiz app
        </h1>
        <hr className="h-0.5  border-none bg-[#707070]" />
        {result ? <></> : <>
          <h2 className="text-lg lg:text-[27px] font-medium ">
            {index + 1}. {question.question}
          </h2>
          <ul>
            <li ref={Option1} onClick={(e) => { checkAnswer(e, 1) }}>{question.option1}</li>
            <li ref={Option2} onClick={(e) => { checkAnswer(e, 2) }}>{question.option2}</li>
            <li ref={Option3} onClick={(e) => { checkAnswer(e, 3) }}>{question.option3}</li>
            <li ref={Option4} onClick={(e) => { checkAnswer(e, 4) }}>{question.option4}</li>
          </ul>
          <button onClick={next} className="m-auto lg:h-[55px] lg:w-[230px] px-12 py-1 bg-blue-500 text-white text-[18px] lg:text-[25px] rounded-lg  cursor-pointer">Next</button>
          <div className="mx-auto">{index + 1} of {data.length} questions</div></>}
        {result ? <> <div className="flex  items-center  space-x-2">
          <h2 className="text-lg">You scored {score} out of {data.length}</h2>
          {score > 5 ? <h2 className="text-md font-bold text-green-600">Passed</h2> : <h2 className="text-red-500 capitalize font-bold text-md">failed</h2>}
        </div>
          <button className="m-auto lg:h-[55px] lg:w-[230px] px-12 py-1 bg-blue-500 text-white text-[18px] lg:text-[25px] rounded-lg  cursor-pointer" onClick={reset}>Restart</button></>:<></>}
      </div>
    </div>
  );
}
