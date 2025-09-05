import Head from 'next/head';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Resources() {
  return (
    <>
      <Head>
        <title>Resources & Documentation | OpenPIIMap</title>
        <meta
          name="description"
          content="Your complete guide to understanding and using OpenPIIMap. Find documentation, examples, and FAQs."
        />
        <link rel="canonical" href="https://www.openpiimap.org/resources" />
      </Head>

      <Header />

      <main className="container py-5">
        <h1 className="poppins-bold mb-3">Resources & Documentation</h1>
        <p className="lead mb-4 text-muted">
          Welcome to the OpenPIIMap Documentation Hub – your complete guide to understanding and using OpenPIIMap. Here you’ll find everything from quick start instructions to detailed guides, real-world examples, and FAQs to help you make the most of our privacy data resources and build with confidence.
        </p>

        <hr className="my-5" />

        <section className="mb-5">
          <h2 className="poppins-semibold mb-4 text-center">Getting Started: Your Journey to PII Mastery</h2>
          <div className="card-group">
            <div className="card text-center p-4">
              <div className="card-body">
                <h5 className="card-title poppins-semibold">Grab the Data</h5>
                <p className="card-text text-muted">Head over to our <Link href="https://github.com/intelation/openpiimap" target="_blank">GitHub repository</Link> and download the latest YAML files. They're your keys to a world of global PII definitions.</p>
              </div>
            </div>
            <div className="card text-center p-4">
              <div className="card-body">
                <h5 className="card-title poppins-semibold">Plug and Play</h5>
                <p className="card-text text-muted">Integrate the YAML data seamlessly into your existing workflow. Whether you’re building modern web apps or backend pipelines, OpenPIIMap adapts easily.</p>
              </div>
            </div>
            <div className="card text-center p-4">
              <div className="card-body">
                <h5 className="card-title poppins-semibold">Start Scanning</h5>
                <p className="card-text text-muted">You’re all set! Use our PII definitions to instantly identify and classify sensitive data in your applications, ensuring you’re always one step ahead.</p>
              </div>
            </div>
          </div>

          <div className="row mt-4">
            <div className="col-md-6 mb-4">
              <div className="card bg-light p-3">
                <h6 className="fw-bold mb-2">✅ Next.js Example (using js-yaml)</h6>
                <pre className="p-2 rounded bg-dark text-white">
                  <code className="language-javascript">
{`import yaml from 'js-yaml';
import fs from 'fs';

export default function validateData(input) {
  const piiSchema = yaml.load(fs.readFileSync('pii_definitions.yaml', 'utf8'));
  const patterns = piiSchema.regex_patterns;

  return Object.values(patterns).some((regex) => new RegExp(regex).test(input));
}`}
                  </code>
                </pre>
              </div>
            </div>
            <div className="col-md-6 mb-4">
              <div className="card bg-light p-3">
                <h6 className="fw-bold mb-2">✅ Python Example (using PyYAML)</h6>
                <pre className="p-2 rounded bg-dark text-white">
                  <code className="language-python">
{`import yaml, re

with open("pii_definitions.yaml", "r") as file:
    pii_schema = yaml.safe_load(file)

def contains_pii(text):
    for pattern in pii_schema["regex_patterns"].values():
        if re.search(pattern, text):
            return True
    return False`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-5" />

        <section className="mb-5">
          <h2 className="poppins-semibold mb-4 text-center">The Blueprint: Our YAML Schema</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card text-center p-4 h-100">
                <h5 className="card-title poppins-semibold">pii_types</h5>
                <p className="card-text text-muted">A categorized list of data types, from simple names to complex health information.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card text-center p-4 h-100">
                <h5 className="card-title poppins-semibold">regex_patterns</h5>
                <p className="card-text text-muted">The precise formulas that help you find every last piece of PII, no matter where it’s hiding.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card text-center p-4 h-100">
                <h5 className="card-title poppins-semibold">example_data</h5>
                <p className="card-text text-muted">Real-world snippets that show you exactly how our patterns work, making it easy to test and verify.</p>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-5" />

        <section className="mb-5">
          <h2 className="poppins-semibold mb-4 text-center">Real Solutions for Real-World Problems</h2>
          <div className="row justify-content-center">
            <div className="col-md-4 mb-4">
              <div className="card text-center p-4 h-100">
                <h5 className="poppins-semibold">For Developers</h5>
                <p className="card-text text-muted">Tired of manual data checks? Automate your data validation and masking processes, allowing you to focus on what you do best: building great software.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card text-center p-4 h-100">
                <h5 className="poppins-semibold">For Compliance Teams</h5>
                <p className="card-text text-muted">Stay effortlessly on top of complex global regulations like GDPR, CCPA, and HIPAA. Use our robust definitions to ensure your data handling practices are always compliant and auditable.</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card text-center p-4 h-100">
                <h5 className="poppins-semibold">For Cybersecurity Experts</h5>
                <p className="card-text text-muted">Strengthen your defenses proactively. Identify sensitive data leaks and vulnerabilities before they can escalate into a major breach, ensuring your systems remain secure.</p>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-5" />

        <section className="mb-5">
          <h2 className="poppins-semibold mb-3">Your Questions, Answered (FAQs)</h2>
          <div className="accordion" id="faqAccordion">
            <div className="accordion-item">
              <h3 className="accordion-header" id="headingOne">
                <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
                  What if a PII type is missing?
                </button>
              </h3>
              <div id="collapseOne" className="accordion-collapse collapse" aria-labelledby="headingOne" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  This is an open-source project, and we value community contributions! Submit a pull request on GitHub to add new definitions.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h3 className="accordion-header" id="headingTwo">
                <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                  Is this free to use?
                </button>
              </h3>
              <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  Absolutely. OpenPIIMap is built by the community, for the community. It’s open-source and free forever.
                </div>
              </div>
            </div>
            
            <div className="accordion-item">
              <h3 className="accordion-header" id="headingThree">
                <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                  How frequently is OpenPIIMap data updated?
                </button>
              </h3>
              <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  OpenPIIMap's data is updated regularly, especially when new privacy regulations or changes in PII definitions occur. We value community contributions and expert input to ensure the data remains current.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h3 className="accordion-header" id="headingFour">
                <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                  Does OpenPIIMap work with other privacy tools?
                </button>
              </h3>
              <div id="collapseFour" className="accordion-collapse collapse" aria-labelledby="headingFour" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  Yes, OpenPIIMap is designed to integrate seamlessly with other data privacy and security tools. Its flexible YAML format allows it to adapt to various data scanners, compliance platforms, and development frameworks.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h3 className="accordion-header" id="headingFive">
                <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                  How can I mask or anonymize PII in my application?
                </button>
              </h3>
              <div id="collapseFive" className="accordion-collapse collapse" aria-labelledby="headingFive" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  OpenPIIMap provides definitions to identify PII. Once identified, you can mask (e.g., replace with ***), encrypt, or anonymize the data according to your application's logic. More detailed guidance can be found in our Practical Playbooks.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h3 className="accordion-header" id="headingSix">
                <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                  What languages does OpenPIIMap support?
                </button>
              </h3>
              <div id="collapseSix" className="accordion-collapse collapse" aria-labelledby="headingSix" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  OpenPIIMap's definitions are designed to identify PII globally. While the primary definitions are in English, many patterns are language-agnostic. We are continuously working on adding more language-specific support in the future.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h3 className="accordion-header" id="headingSeven">
                <button className="accordion-button collapsed fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
                  Can I customize OpenPIIMap for my organization?
                </button>
              </h3>
              <div id="collapseSeven" className="accordion-collapse collapse" aria-labelledby="headingSeven" data-bs-parent="#faqAccordion">
                <div className="accordion-body">
                  Absolutely! OpenPIIMap's YAML definitions are easily customizable to meet your organization's specific needs. You can add or modify your own PII definitions, regular expressions, and data types.
                </div>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-5" />

        <section className="mb-5">
          <h2 className="poppins-semibold mb-3">Practical Playbooks</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="p-4 rounded border h-100">
                <p className="fw-bold mb-0">Validating data</p>
                <p className="text-muted mb-0">against OpenPIIMap definitions</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="p-4 rounded border h-100">
                <p className="fw-bold mb-0">Integrating OpenPIIMap</p>
                <p className="text-muted mb-0">with your apps and pipelines</p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="p-4 rounded border h-100">
                <p className="fw-bold mb-0">Designing efficient compliance workflows</p>
                <p className="text-muted mb-0">using our resources</p>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-5" />

        <section>
          <h2 className="poppins-semibold mb-3 ">Need a Hand?</h2>
          <div className="p-4 bg-light rounded text-center">
            <p className="lead fw-bold">Join our vibrant community!</p>
            <p className="text-muted">Our <Link href="https://github.com/intelation/openpiimap/discussions" target="_blank">GitHub forum</Link> is the perfect place to ask questions, share ideas, and connect with other privacy advocates and OpenPIIMap users.</p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}