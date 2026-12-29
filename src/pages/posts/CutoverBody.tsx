export default function CutoverBody() {
  return (
    <>
      <p>
        A move to AWS or Azure is ready for cutover when the list below is filled in. The list is the last page of the migration packet. Names sit next to each line before the window opens.
      </p>
      <h2>Before the window</h2>
      <ul>
        <li>A named owner for the cutover, and a named owner for rollback.</li>
        <li>Identity tested on the new environment: roles, SSO, and the break-glass account.</li>
        <li>DNS TTL lowered ahead of the window, with every record that will change written down.</li>
        <li>The data path rehearsed, including the time required to reverse it.</li>
        <li>Security groups and firewall policy checked against the new addresses.</li>
        <li>A bridge channel, and the list of people on it.</li>
        <li>A clock time at which the window stops and the previous environment stays in service.</li>
      </ul>
      <h2>During the window</h2>
      <p>
        The bridge follows the written order: data, identity, DNS, then a check that a real user path works. Each step has a person who calls it done. If the clock hits the stop time, rollback runs from the same page.
      </p>
      <h2>After the window</h2>
      <p>
        The diagram is updated to the state that is now live. Logs are checked for the flows the firewall and the cloud trail should show. The runbook names the new accounts, the policy location, and the on-call path. That updated packet is the handoff.
      </p>
    </>
  )
}
