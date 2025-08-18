function Author() {
  return (
    <>
      <div className="author--content--container">
        <div className="author--content--heading">
          <h2>About the Author</h2>
        </div>
        <div className="author--content--text">
          <p>
            Hi, I'm Stefan, a passionate hardware enthusiast and tech blogger
            with over 8 years of hands-on experience in the computer hardware
            industry. My journey began with building custom PCs and quickly
            evolved into a deep passion for analyzing and reviewing the latest
            hardware innovations.
          </p>
          <p>
            With extensive experience in benchmarking CPUs, GPUs, and complete
            systems, I bring a data-driven approach to hardware testing. My
            engineering background helps me break down complex technical
            concepts into easy-to-understand insights for readers of all
            expertise levels.
          </p>
          <p>
            I created this blog to share my in-depth knowledge and help others
            make informed decisions about their hardware purchases. My
            commitment to honest, unbiased reviews and thorough testing
            methodology has earned the trust of our growing tech community.
            Thank you for being part of this journey in exploring and
            understanding the fascinating world of computer hardware!
          </p>
        </div>
      </div>
      <div className="author--image--container">
        <img
          src="/images/user.jpg"
          alt="Portrait of Stefan, author of the hardware blog"
        />
      </div>
    </>
  );
}

export default Author;
