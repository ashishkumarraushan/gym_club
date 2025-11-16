import React from "react";

const WorkoutSessions = () => {
  return (
    <section className="workout_session">
      <div className="wrapper">
        <h1>TOP WORKOUT SESSION</h1>
        <p>
          This workout plan will help you stay fit and healthy. It is easy to follow and good for everyone
        </p>
        <img src="/img5.jpg" alt="workout" />
      </div>
      <div className="wrapper">
        <h1>FEATURED BOOTCAMPS</h1>
        <p>
          Here are some top bootcamps that can help you learn new skills and grow faster.
        </p>
        <div className="bootcamps">
          <div>
            <h4>Learn new skills with our helpful bootcamps.</h4>
            <p>
              These bootcamps are designed to teach you step-by-step and make learning easy for everyone.
            </p>
          </div>
          <div>
            <h4>Build your skills with our focused bootcamp sessions.</h4>
            <p>
              These sessions are designed to help you concentrate on specific skills and improve quickly.
            </p>
          </div>
          <div>
            <h4>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</h4>
            <p>
              These bootcamps offer a variety of programs to suit different learning styles and goals.
            </p>
          </div>
          <div>
            <h4>Join our community and grow together.</h4>
            <p>
              Join our community to connect with others, share your progress, and stay motivated on your fitness journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkoutSessions;
