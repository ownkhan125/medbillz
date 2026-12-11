import BuildOnScroll from "@/components/animations/BuildOnScroll";
import Container from "@/components/ui/Container";
import GlassBlobs from "@/components/ui/GlassBlobs";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";

// Bar length: each month's revenue against the peak month (July, $542,054.26).
export default function CaseSummarySection() {
  return (
    <Panel id="executive-case-summary" tone="dark">
      <GlassBlobs />
      <Container>
        <SectionHeader
          eyebrow="03 · Executive Case Summary"
          title={
            <>
              Revenue performance <span className="heading-accent">before & after engagement</span>
            </>
          }
          text="Reported monthly revenue was $65,495.71 in January and $89,753.14 in February. Following engagement, reported figures increased from March onward, reaching $542,054.26 in July."
        />
      </Container>
      <Container className="mt-12 lg:mt-16">
        <BuildOnScroll className="case-columns case-columns-even">
          <div className="case-stats">
            <div className="case-stat glass" data-build="frame">
              <p className="case-stat-value" data-build="pop">
                $77,624
              </p>
              <p className="case-stat-label" data-build="text">
                Avg. Jan-Feb baseline
              </p>
            </div>
            <div className="case-stat glass" data-build="frame">
              <p className="case-stat-value" data-build="pop">
                $542,054
              </p>
              <p className="case-stat-label" data-build="text">
                Peak month (July)
              </p>
            </div>
            <div className="case-stat glass" data-build="frame">
              <p className="case-stat-value case-stat-highlight" data-build="pop">
                6.98×
              </p>
              <p className="case-stat-label" data-build="text">
                July vs. baseline
              </p>
            </div>
          </div>

          <div className="revenue-chart glass" data-build="frame">
            <p className="revenue-chart-head" data-build="fill">
              <span>Month</span>
              <span>Reported revenue</span>
            </p>
            <ol className="revenue-bars">
              <li className="revenue-bar" style={{ "--bar": 0.121 }} data-build="fill">
                <span className="revenue-bar-month">January</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$65,495.71</span>
              </li>
              <li className="revenue-bar" style={{ "--bar": 0.166 }} data-build="fill">
                <span className="revenue-bar-month">February</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$89,753.14</span>
              </li>
              <li className="revenue-bar" style={{ "--bar": 0.392 }} data-build="fill">
                <span className="revenue-bar-month">March</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$212,595.13</span>
              </li>
              <li className="revenue-bar" style={{ "--bar": 0.472 }} data-build="fill">
                <span className="revenue-bar-month">April</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$256,030.19</span>
              </li>
              <li className="revenue-bar" style={{ "--bar": 0.763 }} data-build="fill">
                <span className="revenue-bar-month">May</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$413,512.02</span>
              </li>
              <li className="revenue-bar" style={{ "--bar": 0.882 }} data-build="fill">
                <span className="revenue-bar-month">June</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$478,329.12</span>
              </li>
              <li className="revenue-bar" style={{ "--bar": 1 }} data-build="fill">
                <span className="revenue-bar-month">July</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$542,054.26</span>
              </li>
              <li className="revenue-bar" style={{ "--bar": 0.844 }} data-build="fill">
                <span className="revenue-bar-month">August</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$457,713.27</span>
              </li>
              <li className="revenue-bar" style={{ "--bar": 0.949 }} data-build="fill">
                <span className="revenue-bar-month">September</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$514,145.00</span>
              </li>
              <li className="revenue-bar" style={{ "--bar": 0.537 }} data-build="fill">
                <span className="revenue-bar-month">October</span>
                <span className="revenue-bar-track" aria-hidden="true" />
                <span className="revenue-bar-value">$291,160.79</span>
              </li>
            </ol>
          </div>
        </BuildOnScroll>
      </Container>
    </Panel>
  );
}
