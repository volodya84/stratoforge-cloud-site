export default function VmSeriesBody() {
  return (
    <>
      <p>
        Palo Alto VM-Series earns its place when route tables send traffic to its interfaces. A firewall attached to a VPC, with the workload routes still pointed at a local target, logs the traffic that happens to pass it and misses the rest.
      </p>
      <h2>A placement that matches the tiers</h2>
      <p>For a single availability zone, the address plan in the sample assessment looks like this:</p>
      <pre className="code">
        <code>{`resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_support   = true
  enable_dns_hostnames = true
}

resource "aws_subnet" "public" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.1.0/24"
  availability_zone = "us-east-1a"
}

resource "aws_subnet" "app" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.2.0/24"
  availability_zone = "us-east-1a"
}

resource "aws_subnet" "data" {
  vpc_id            = aws_vpc.main.id
  cidr_block        = "10.0.3.0/24"
  availability_zone = "us-east-1a"
}`}</code>
      </pre>
      <p>
        VM-Series is a set of interfaces in those subnets. The public interface takes ingress from the load balancer. The private interfaces are the next hop for the app and data route tables, including the path between those two tiers. A security group remains the coarse allow-list. The firewall policy is the record of which flows are intended, and the traffic log is how that record is checked.
      </p>
      <h2>What the drawing has to show</h2>
      <ul>
        <li>The ingress path, from the internet gateway through the load balancer to VM-Series.</li>
        <li>The east-west path between app and data, with the firewall as the next hop in the proposed state.</li>
        <li>Egress through the NAT gateway, and gateway endpoints for services such as S3 so that traffic stays on the Amazon network.</li>
        <li>The route table entries that make those paths true. They are what places the firewall on the path.</li>
      </ul>
      <p>
        Multi-zone designs repeat the interfaces and the routes per zone, with a clear rule for how a failed zone’s traffic is treated. That rule belongs on the same sheet as the addresses.
      </p>
    </>
  )
}
