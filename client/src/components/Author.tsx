function Author() {
  return (
    <>
      <div className="author--content--container">
        <div className="author--content--heading">
          <h2>About the Author</h2>
        </div>
        <div className="author--content--text">
          <p>
            Hi, I'm Stefan, a tech enthusiast and hardware expert with a passion
            for keeping you informed about the latest developments in computer
            hardware. With years of experience testing and reviewing computer
            components, I bring you detailed insights into the newest GPUs,
            CPUs, and other hardware innovations.
          </p>
          <p>
            Through this blog, I share in-depth analysis of hardware
            performance, market trends, and practical recommendations to help
            you make informed decisions about your tech purchases. My focus is
            on delivering accurate, unbiased information that helps both
            enthusiasts and professionals stay up-to-date with the rapidly
            evolving world of computer hardware.
          </p>
        </div>
      </div>
      <div className="author--image--container">
        <img
          src="/images/user.jpg"
          alt="Stefan - Hardware Blog Author"
          title="Stefan - Hardware Blog Author"
        />
      </div>
    </>
  );
}

export default Author;
