<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-sukashi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-sukashi-v1`
- **Display Name**: Sukashi Ad-Tech Supply Chain Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `sukashiAdSupplyChainToRepositoryAnchor` -> `gov.RepositoryAnchor`, `sukashiAdSupplyChainToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SellerAccount` (PK: `entityId`) — A registered seller account declared in sellers.json by an ad exchange, representing an entity authorized to sell ad inventory on behalf of publishers.
- `AuthorizedSeller` (PK: `entityId`) — A publisher's declaration in ads.txt or app-ads.txt authorizing a specific seller to sell its inventory, forming one side of the two-sided handshake.
- `DeliveryNode` (PK: `entityId`) — A network delivery node (IP, DNS, WHOIS, or ASN) observed in the ad-tech supply chain, used to trace ad serving paths and detect infrastructure anomalies.
- `FraudSignal` (PK: `entityId`) — A detected anomaly or fraud indicator in the ad-tech supply chain, such as a seller claimed by two domains, missing sellers.json confirmation, or spoofed inventory patterns.
- `AdCreative` (PK: `entityId`) — A registered ad creative artifact tracked through the supply chain, used to map creative-to-seller-to-publisher relationships and detect creative-level fraud.
- `AuthEdge` (PK: `entityId`) — An edge in the authentication graph connecting a publisher domain to an exchange domain, representing the trust boundary between supply and demand sides.
