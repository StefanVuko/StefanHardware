function Author() {
  return (
    <>
      <div className="author--content--container">
        <div className="author--content--heading">
          <h2>About the Author</h2>
        </div>
        <div className="author--content--text">
          <p>
            Hi, I'm Stefan, a passionate hardware enthusiast and tech blogger. With years of experience building PCs, testing the latest CPUs and GPUs, and following industry trends, I created this blog to share my knowledge and help others make informed decisions. My goal is to provide honest reviews, practical guides, and up-to-date news for everyone interested in computer hardware. Thank you for visiting and being part of our tech community!
          </p>
        </div>
      </div>
      <div className="author--image--container">
        <img src="/images/user.jpg" alt="Portrait of Stefan, author of the hardware blog" />
      </div>
    </>
  );
}

export default Author;
