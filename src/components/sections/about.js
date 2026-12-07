import React, { useEffect, useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  /*
   * Without this these render in the body slate with no underline, inherited from the
   * global anchor rule, so they read as plain prose. Same fix as the job panels.
   */
  p a {
    ${({ theme }) => theme.mixins.inlineLink};
  }

  ul.skills-list {
    display: grid;
    grid-template-columns: repeat(3, minmax(140px, 200px));
    grid-gap: 0 10px;
    padding: 0;
    margin: 20px 0 0 0;
    overflow: hidden;
    list-style: none;

    li {
      position: relative;
      margin-bottom: 10px;
      padding-left: 20px;
      font-family: var(--font-mono);
      font-size: var(--fz-xs);

      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--green);
        font-size: var(--fz-sm);
        line-height: 12px;
      }
    }
  }
`;
const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: 70%;
  }

  .wrapper {
    ${({ theme }) => theme.mixins.boxShadow};
    display: block;
    position: relative;
    width: 100%;
    border-radius: var(--border-radius);
    background-color: var(--green);

    &:hover,
    &:focus {
      outline: 0;
      transform: translate(-4px, -4px);

      &:after {
        transform: translate(8px, 8px);
      }

      .img {
        filter: none;
        mix-blend-mode: normal;
      }
    }

    .img {
      position: relative;
      border-radius: var(--border-radius);
      mix-blend-mode: multiply;
      filter: grayscale(100%) contrast(1);
      transition: var(--transition);
    }

    &:before,
    &:after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    &:before {
      top: 0;
      left: 0;
      background-color: var(--navy);
      mix-blend-mode: screen;
    }

    &:after {
      border: 2px solid var(--green);
      top: 14px;
      left: 14px;
      z-index: -1;
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, [prefersReducedMotion]);

  //const skills = ['JavaScript (ES6+)', 'TypeScript', 'React', 'Eleventy', 'Node.js', 'WordPress'];
  const skills = [
    'Flutter',
    'Java',
    'Spring-boot',
    'ASP.Net',
    'Python',
    'SQL/No-SQL',
    'Node.js',
    'Rust/Go',
    'React/Next/Vue',
    'Kotlin',
    'PHP Laravel',
    'MySQL/MongoDB',
  ];

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              I enjoy creating things that live on the internet. Implemented Configurable{' '}
              <a href="https://github.com/devondragon/SpringUserFramework/issues/158">
                Password Policy
              </a>{' '}
              to validate user's password!
            </p>

            <p>
              I’ve had the privilege of Delivering custom softwares during my time with{' '}
              {/* <a href="https://www.upwork.com/">Upwork</a>. Delivered custom softwares during my time with{' '} */}
              {/* <a href="https://www.digitalsanctuary.com">Digital Santuary</a>,{' '} */}
              <a href="https://wazobia.tech/">Zinox technology</a> and{' '}
              <a href="https://www.collaction.org/">Collaction</a>. Now working with the team at{' '}
              <a href="https://datafidelity.ng/" target="_blank" rel="noopener noreferrer">
                Data Fidelity
              </a>
              , building{' '}
              <a
                href="https://platform-ui-staging.onrender.com/"
                target="_blank"
                rel="noopener noreferrer">
                Api Marketplace
              </a>
              .
            </p>
            <p>Here are a few technologies I’ve mastered:</p>
          </div>

          <ul className="skills-list">
            {skills && skills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <StaticImage
              className="img"
              src="../../images/me.jpg"
              width={500}
              quality={95}
              formats={['AUTO', 'WEBP', 'AVIF']}
              alt="Headshot"
            />
          </div>
        </StyledPic>
      </div>
    </StyledAboutSection>
  );
};

export default About;
