import "../global.css";
import Button from "../src/components/button";
import Field from "../src/components/field";
import Input from "../src/components/input";

function HomePage() {
  return (
    <>
      <section className="px-4">
        <div className="flex flex-col gap-2.5">
          <h1 className="text-3xl">Software engineering jobs</h1>
          <p className="text-stone-600">
            Browse open roles from company career pages and hiring platforms.
          </p>
        </div>
      </section>

      <img src="/images/hero.webp" alt="" className="h-30" />

      <section aria-labelledby="job-search-heading" className="px-4">
        <h2 id="job-search-heading" className="sr-only">
          Search software engineering jobs
        </h2>

        <form
          aria-labelledby="job-search-heading"
          className="flex flex-col gap-2"
        >
          <Field htmlFor="roles-and-keywords" label="JOB TITLES AND KEYWORDS">
            <Input
              id="roles-and-keywords"
              name="keywords"
              type="text"
              placeholder="e.g. Software Engineer, Design Engineer, Backend Software Engineer..."
            />
          </Field>

          <Field htmlFor="location" label="LOCATION PREFERENCES">
            <Input
              id="location"
              name="location"
              type="text"
              placeholder="Anywhere, or remote"
            />
          </Field>

          <Button type="submit" className="group mt-2 justify-normal">
            <span className="mr-auto">Search roles</span>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="128"
              height="128"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
              className="size-3 stroke-paper-100 transition-all duration-150 motion-reduce:transition-none group-hover:stroke-stone-100 group-hover:-translate-x-1.5"
            >
              <g transform="translate(0.75 0.75) scale(0.938)">
                <g transform="translate(12, 12) rotate(0) scale(-1, 1) translate(-12, -12)">
                  <g>
                    <path
                      d="M16.141 23.188L23.2 16.129 16.141 9.07M23.2 16.129H6.259C4.761 16.129 3.325 15.535 2.267 14.475 1.206 13.416 0.612 11.98 0.612 10.482V0.6"
                      fill="none"
                      stroke="inherit"
                      strokeWidth="2"
                    />
                  </g>
                </g>
              </g>
            </svg>
          </Button>
        </form>
      </section>
    </>
  );
}

export default HomePage;
