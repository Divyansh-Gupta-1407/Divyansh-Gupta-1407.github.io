import { SourceLink } from "../components/Links.tsx";
import { MessagePath } from "../components/MessagePath.tsx";
import { Unbroken } from "../components/Unbroken.tsx";
import { agentBox, agentBoxCalls, compactProjects, configMesh, forgeFlow } from "../data/projects.ts";
import styles from "./Work.module.css";

const Body = ({ text }: { text: string[] }) => text.map((paragraph) => <p key={paragraph} className="muted"><Unbroken>{paragraph}</Unbroken></p>);

export function Work() {
  return (
    <div id="work">
      <section className="section">
        <h2>{forgeFlow.name}</h2>
        <div className={styles.split}>
          <div className="prose">
            <h3 className="lead">{forgeFlow.summary}</h3>
            <Body text={forgeFlow.body} />
            <SourceLink project={forgeFlow} />
          </div>
          <dl className={styles.results}>
            {forgeFlow.results?.map(({ value, detail }) => <div key={value}><dt>{value}</dt><dd><Unbroken>{detail}</Unbroken></dd></div>)}
          </dl>
        </div>
      </section>

      <section className={`section ${styles.figureLed}`}>
        <div className="prose">
          <h2>{configMesh.name}</h2>
          <h3 className="lead">{configMesh.summary}</h3>
          <Body text={configMesh.body} />
          <SourceLink project={configMesh} />
        </div>
        <MessagePath />
      </section>

      <section className="section">
        <h2>{agentBox.name}</h2>
        <div className={styles.split}>
          <h3 className="lead">{agentBox.summary}</h3>
          <div className="prose"><Body text={agentBox.body} /></div>
        </div>
        <ul className={styles.calls}>
          {agentBoxCalls.map(({ call, verdict, label, outcome }) => (
            <li key={call}><code>{call}</code><span className={styles[verdict]}>{label}</span><span className="muted">{outcome}</span></li>
          ))}
        </ul>
        <SourceLink project={agentBox} />
      </section>

      <section className="section">
        <h2 className="lead">Also built</h2>
        <div className={styles.compact}>
          {compactProjects.map((project) => (
            <article key={project.name} className="prose">
              <h3 className="sub">{project.name}</h3>
              <p className="muted">{project.summary}</p>
              <SourceLink project={project} />
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
