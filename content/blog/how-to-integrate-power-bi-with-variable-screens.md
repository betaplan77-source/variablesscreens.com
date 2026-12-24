---
title: "Integrate Power BI on TV Screens: SSO vs. Service Principal"
date: "2026-12-25"
dateModified: "2026-12-25"
category: "Dashboards"
summary: "Illustrated step-by-step guide to displaying private Power BI dashboards on TV screens using Microsoft Single Sign-On (SSO) or a Service Principal."
coverImage: "/blog/power-bi-integration/cover.webp"
author:
  name: "Sam Reed"
  picture: "/author/editorial.png"
  role: "Solutions Architecture at Variable Screens"
tags:
  - "Power BI"
  - "Digital Signage"
  - "Microsoft Entra ID"
  - "Service Principal"
  - "Single Sign-On"
  - "TV Dashboards"
faqs:
  - question: "Should I use Microsoft Single Sign-On or a Service Principal to display Power BI on TVs?"
    answer: "Use Microsoft Single Sign-On (SSO) for the fastest setup when an existing Microsoft 365 user account already has access to the reports you need. Choose a Microsoft Entra Service Principal for production 24/7 wallboards so displays are not tied to an individual employee's login, MFA prompts, or password rotation."
  - question: "Can a Service Principal access reports inside My workspace?"
    answer: "No. Microsoft Entra Service Principals only work with regular shared Power BI workspaces. Move or publish your reports to a dedicated workspace before granting workspace access to your Service Principal or security group."
  - question: "Which value should I copy when creating a client secret in Microsoft Entra ID?"
    answer: "Always copy the secret's Value column immediately after creating it, not the Secret ID. Microsoft displays the secret Value only once and masks it permanently after you leave the page."
  - question: "Why does my Service Principal authenticate but return zero workspaces?"
    answer: "Enabling the tenant-level Fabric API setting does not grant access to individual workspaces. You must open each target workspace in Power BI Service, click Manage access, and add your security group or Service Principal with an appropriate role such as Member or Contributor."
  - question: "Do I need dedicated capacity for Power BI Service Principal embedding?"
    answer: "API authentication and embedded rendering are separate. For production App Owns Data embedding, the target workspace must be assigned to an eligible dedicated capacity such as Power BI Embedded (A1 or higher) or eligible Premium/Fabric capacity."
---

# How to Integrate Power BI with Variable Screens: Single Sign-On vs. Service Principal

Putting live Power BI reports on office TVs, operations walls, and shop-floor displays sounds straightforward until you try doing it inside a regular browser tab. Sessions expire overnight, MFA prompts interrupt unattended monitors, and nobody wants to type corporate credentials using a TV remote.

To solve this cleanly, our digital signage platform (**Variable Screens** / the **Variabl** dashboard shown in the screenshots below) supports two secure ways to connect private Power BI content. Pick the setup method that fits your team to jump straight to its walkthrough:

<div class="method-jump-grid">
  <a href="#method-1-connect-power-bi-with-microsoft-single-sign-on-sso" class="method-jump-card">
    <div class="method-jump-badges">
      <span class="method-jump-label">Method 1</span>
      <span class="method-jump-pill">Fastest · ~2 min</span>
    </div>
    <div class="method-jump-title">Microsoft Single Sign-On (SSO)</div>
    <div class="method-jump-desc">Sign in directly with an existing Microsoft 365 account that has Power BI access. Works with My Workspace and shared workspaces.</div>
    <div class="method-jump-cta">Jump to Method 1 ↓</div>
  </a>
  <a href="#method-2-set-up-a-microsoft-entra-service-principal-for-power-bi" class="method-jump-card method-jump-card-featured">
    <div class="method-jump-badges">
      <span class="method-jump-label">Method 2</span>
      <span class="method-jump-pill method-jump-pill-accent">Best for 24/7 TVs · ~15 min</span>
    </div>
    <div class="method-jump-title">Microsoft Entra Service Principal</div>
    <div class="method-jump-desc">Unattended App Owns Data authentication via Microsoft Entra ID and security groups — independent of individual employee logins.</div>
    <div class="method-jump-cta">Jump to Method 2 ↓</div>
  </a>
</div>

This walkthrough covers both methods end-to-end with annotated screenshots highlighting every button, menu, and configuration field you need.

---

## Single Sign-On vs. Service Principal: Which Should You Choose?

| Consideration | Method 1: Microsoft Single Sign-On (SSO) | Method 2: Microsoft Entra Service Principal |
| --- | --- | --- |
| **Setup time** | Under 2 minutes | 10–15 minutes (Azure/Entra + Power BI portals) |
| **Best suited for** | Quick pilots, single teams, smaller rollouts | Unattended 24/7 signage, enterprise IT, multi-screen walls |
| **Identity model** | Delegated access tied to a Microsoft 365 user | Dedicated non-human app identity in Microsoft Entra ID |
| **Admin role required** | Usually none (unless your tenant blocks app consent) | Entra ID app/group permissions + Fabric/Power BI Admin |
| **Supported workspaces** | `My Workspace` and shared workspaces | Regular shared workspaces only (not `My Workspace`) |
| **Password & offboarding resilience** | Depends on the signed-in user's account | Independent of employee accounts (rotates on secret expiry) |
| **Production embedding capacity** | Uses signed-in user's Power BI license | Requires eligible dedicated capacity (Embedded A1+, Premium, or Fabric) |

> **Tip:** You can connect **both** methods inside Integrations if you want to start quickly with Single Sign-On while your IT team prepares a Service Principal for production displays.

---

## Method 1: Connect Power BI with Microsoft Single Sign-On (SSO)

If you already sign into Power BI with an organizational Microsoft 365 account and want reports on a screen right away, Single Sign-On is the fastest path. You authorize once inside the web console, and your paired Android TV or Windows players pull live content securely without ever storing a Microsoft login on the TV itself.

### Step 1: Open Integrations and launch Microsoft Sign-In

1. Log in to your dashboard and open **Integrations** from the left navigation menu.
2. Locate the **Microsoft Power BI** card and make sure the **Integrate through Sign-in** tab is selected **(1)**.
3. Click **Sign in with Microsoft** **(2)** on the right side of the card.

![Integrations page showing the Integrate through Sign-in tab and Sign in with Microsoft button highlighted](/blog/power-bi-integration/sso-01-integrations-signin.webp)

### Step 2: Choose your Microsoft account

Microsoft's authentication screen will open. Select the organizational Microsoft 365 account that has access to your Power BI workspaces and reports (or choose **Use another account** to sign in with a different work account).

![Microsoft Pick an account prompt with the organizational Power BI user account highlighted](/blog/power-bi-integration/sso-02-pick-microsoft-account.webp)

If this is your first time authorizing the integration, review and accept the requested delegated Power BI read permissions.

### Step 3: Verify the connection

You will be redirected back to **Integrations**. The **Microsoft Power BI** card will now display a green **Connected** badge along with the signed-in Microsoft account and connection date. You can click **Browse Power BI content** anytime to preview your workspaces, or move straight to **Playlists** to add a report to your screens.

![Connected Microsoft Power BI card in Integrations with Browse Power BI content button highlighted](/blog/power-bi-integration/sso-03-connected-browse-content.webp)

### Step 4: Add a Power BI report inside Playlists

1. Open **Playlists (1)** from the left sidebar and select the playlist you want to update from the playlist dropdown **(2)** (for example, `my playlist`).
2. In the **Apps** panel on the right, click the **Power BI (3)** asset to insert a live Power BI report or dashboard into the playlist.

![Playlists view highlighting the Playlists sidebar item, playlist selector dropdown, and Power BI asset in the Apps panel](/blog/power-bi-integration/sso-04-playlists-add-powerbi.webp)

3. In the **Microsoft Power BI** dialog (under **Private (Integrations)**), use the workspace dropdown **(1)** to switch between **My Workspace** and any shared workspace your account has access to.
4. Click the report or dashboard you want to display **(2)** (such as **Corporate Spend**), then click **OK (3)** to add it to your playlist.

![Microsoft Power BI asset picker modal inside Playlists highlighting the workspace dropdown, Corporate Spend report card, and OK button](/blog/power-bi-integration/sso-05-playlist-select-powerbi-report.webp)

Once added, assign that playlist to any paired Android TV or Windows screen and your Power BI report will launch fullscreen automatically.

> **When to move to Method 2:** Because Single Sign-On runs on delegated user tokens, access stops if that employee leaves the company or loses workspace permissions. For always-on NOC walls, executive lobbies, and enterprise fleets, set up a Microsoft Entra Service Principal below.

---

## Method 2: Set Up a Microsoft Entra Service Principal for Power BI

A **Service Principal** gives your signage backend its own non-human identity inside Microsoft Entra ID. Rather than authenticating as an employee, the backend authenticates using application credentials scoped strictly to the workspaces and security group you approve.

Throughout the screenshots below, we use the following real-world walkthrough values (replace them with your own organization's naming convention):

| Configuration Item | Example Value Shown in Screenshots |
| --- | --- |
| **Microsoft Entra tenant** | `Variabl` (`variabl.onmicrosoft.com`) |
| **Admin account** | `samreed@variabl.onmicrosoft.com` |
| **Application (Service Principal) name** | `Variabl Power BI Integration` |
| **Client secret description** | `Variabl Power BI Backend` |
| **Security group name** | `Variabl security group Power BI integration` |
| **Target Power BI workspace** | `Variabl worspace` (regular shared workspace) |

All portal steps are performed through Microsoft's official **Microsoft Entra Admin Center** and **Power BI Service** web interfaces.

---

### Part 1: Register an Application in Microsoft Entra ID

#### Step 1: Open Microsoft Entra Admin Center

1. Visit [https://entra.microsoft.com/](https://entra.microsoft.com/) and sign in with an account in your organization's tenant (such as a Global Administrator or Application Administrator).
2. In the left sidebar, expand **Entra ID** and select **App registrations**.

![Microsoft Entra Admin Center home page with App registrations highlighted in the left navigation](/blog/power-bi-integration/sp-01-entra-app-registrations.webp)

#### Step 2: Start a new app registration

On the **App registrations** page, click **+ New registration** in the top toolbar.

![App registrations blade in Microsoft Entra ID with the New registration button highlighted](/blog/power-bi-integration/sp-02-new-registration.webp)

#### Step 3: Complete the registration form

Fill out the **Register an application** form:

1. **Name (1):** Enter a clear, recognizable display name such as `Variabl Power BI Integration` (or `Variabl-PowerBI-Service`).
2. **Supported account types (2):** For most internal company wallboards, select **Accounts in this organizational directory only (Single tenant)** so the app stays scoped exclusively to your tenant. *(Note: the screenshot below shows **Multiple Entra ID tenants** selected for testing; both work, though Single tenant follows least-privilege best practices for internal signage.)*
3. **Redirect URI (optional):** Leave this blank — Service Principal authentication does not use browser redirects.
4. Click **Register (3)** at the bottom left.

![Register an application form in Microsoft Entra ID with Name, Supported account types, and Register button highlighted](/blog/power-bi-integration/sp-03-register-application-form.webp)

#### Understanding App Registration vs. Enterprise Application (Service Principal)

When you click **Register**, Microsoft Entra automatically creates two linked objects in your tenant:

- **App registration:** Holds the app's global definition, credentials, and configuration.
- **Enterprise application (Service principal):** Represents the app's concrete security identity inside your tenant — this is what you will add to your security group and grant workspace permissions to.

On the newly created app's **Overview** page, you can confirm the service principal exists by looking at the **Managed application in local directory** link on the right side (or by navigating to **Entra ID → Enterprise applications → All applications** and searching for your app name).

> **Important:** Do not confuse **Application (client) ID** with **Object ID**. Always use the **Application (client) ID** when authenticating with Power BI APIs.

---

### Part 2: Retrieve Application Credentials & Create a Client Secret

Your signage backend requires three values to authenticate as the Service Principal:

- **Application (client) ID**
- **Directory (tenant) ID**
- **Client secret (Value)**

#### Step 4: Copy the Client ID and Tenant ID

On your app registration's **Overview** page:

1. Copy the **Application (client) ID (1)** — this maps to `POWERBI_CLIENT_ID`.
2. Copy the **Directory (tenant) ID (2)** — this maps to `POWERBI_TENANT_ID`.
3. In the left menu under **Manage**, click **Certificates & secrets (3)**.

![App registration Overview page highlighting Application client ID, Directory tenant ID, and Certificates & secrets](/blog/power-bi-integration/sp-05-app-overview-ids.webp)

#### Step 5: Create a new client secret

1. On the **Certificates & secrets** page, stay on the **Client secrets** tab and click **+ New client secret**.
2. In the **Add a client secret** drawer on the right:
   - Enter a clear **Description (1)** such as `Variabl Power BI Backend`.
   - Select an **Expires (2)** duration (for example, `730 days (24 months)` or whatever rotation interval your security policy requires).
   - Click **Add (3)** at the bottom of the drawer.

![Add a client secret drawer with Description, Expires dropdown, and Add button highlighted](/blog/power-bi-integration/sp-06-add-client-secret-form.webp)

#### Step 6: Copy the client secret Value immediately

Microsoft generates the client secret and displays it in the **Client secrets** table.

Copy the **Value** column (click the copy icon inside the red highlight box) immediately and save it in your password manager or secrets vault.

![Generated client secret table highlighting the Value column with the real secret blurred for security](/blog/power-bi-integration/sp-07-client-secret-copy-value.webp)

> **Security Warning:** Copy the secret's **Value**, **not** the **Secret ID**. Microsoft hides the secret value permanently as soon as you leave or refresh this page. Never commit client secrets to a repository, publish them in docs, or embed them in frontend or Android TV apps — keep them strictly on an encrypted backend.

If you are documenting or storing the three values in a secure backend environment configuration, they map cleanly as:

```bash
POWERBI_CLIENT_ID=your-application-client-id
POWERBI_TENANT_ID=your-directory-tenant-id
POWERBI_CLIENT_SECRET=your-client-secret-value
```

---

### Part 3: Create a Security Group and Add the Service Principal

Rather than allowing *every* Service Principal in your Microsoft Entra tenant to call Power BI APIs, Microsoft recommends scoping API access to a dedicated **Security group**.

#### Step 7: Create a new Security group

1. In Microsoft Entra Admin Center, navigate to **Entra ID → Groups → All groups** and click **+ New group**.
2. Configure the group:
   - **Group type (1):** `Security`
   - **Group name (2):** e.g., `Variabl security group Power BI integration` (or `Variabl-PowerBI-Apps`)
   - **Membership type (3):** `Assigned`
3. Leave optional fields unchanged unless your organization requires owners or descriptions, then click **Create (4)**.

![New Group creation screen with Group type Security, Group name, Membership type Assigned, and Create button highlighted](/blog/power-bi-integration/sp-08-new-security-group.webp)

#### Step 8: Open your newly created security group

Return to **Groups | All groups** (click **Refresh** if it takes a few seconds to appear) and click your new security group (`Variabl security group Power BI integration`).

![All groups list highlighting the newly created Variabl security group Power BI integration](/blog/power-bi-integration/sp-09-open-security-group.webp)

#### Step 9: Navigate to Members and click Add members

Inside the security group's blade:

1. Select **Members (1)** under **Manage** in the left menu.
2. Click **+ Add members (2)** at the top of the panel.

![Security group Members page with Members sidebar link and Add members button highlighted](/blog/power-bi-integration/sp-10-group-members-add.webp)

#### Step 10: Select your Enterprise Application (Service Principal)

1. In the **Add members** search box, search for your application name (e.g., `Variabl Power BI Integration`).
2. Check the box next to the row whose **Type** is **Enterprise application** and whose Application ID matches the Client ID you copied in Step 4 **(1)** — make sure you do **not** select a human user account or another group.
3. Click **Select (2)** at the bottom left.

![Add members drawer showing the matching Enterprise application selected and the Select button highlighted](/blog/power-bi-integration/sp-11-select-service-principal.webp)

#### Step 11: Verify Service Principal membership

Back on the security group's **Members** list (refresh if needed), confirm your application appears with **Type** listed as **Service principal**.

![Security group Members table verifying Variabl Power BI Integration listed with Type Service principal](/blog/power-bi-integration/sp-12-verify-group-member.webp)

---

### Part 4: Enable Power BI / Fabric Tenant API Settings

Next, permit applications in your new security group to call Power BI / Microsoft Fabric APIs. You need the **Fabric Administrator** (or **Power BI Administrator**) role to change tenant settings.

#### Step 12: Open the Power BI Admin portal

1. Visit [https://app.powerbi.com/](https://app.powerbi.com/) and sign in with an administrator account in your tenant.
2. Click the **Settings (gear) icon (1)** in the top-right header.
3. Under **Governance and administration**, click **Admin portal (2)**.

![Power BI Home screen with the Settings gear icon and Admin portal link highlighted](/blog/power-bi-integration/sp-13-powerbi-admin-portal.webp)

#### Step 13: Locate the Service Principal API setting

1. Confirm **Tenant settings (1)** is selected in the left Admin portal navigation.
2. Scroll down to **Developer settings** and click **Service principals can call Fabric public APIs (2)** to expand it.

> **Portal naming note:** In older Power BI documentation or tenant rollouts, this toggle may be named **Allow service principals to use Power BI APIs**. Both control the same Service Principal API permission.

![Power BI Admin portal Tenant settings highlighting Developer settings and Service principals can call Fabric public APIs](/blog/power-bi-integration/sp-14-developer-settings-fabric-api.webp)

#### Step 14: Restrict the setting to your security group and apply

Inside the expanded **Service principals can call Fabric public APIs** panel:

1. Switch the toggle to **Enabled (1)**.
2. Under **Apply to**, select **Specific security groups**, then search for and add your security group (`Variabl security group Power BI integration`) **(2)**.
3. Click **Apply (3)** to save.

![Expanded Fabric public APIs tenant setting showing Enabled toggle, Specific security groups field, and Apply button highlighted](/blog/power-bi-integration/sp-15-enable-security-group-api.webp)

Allow up to 15 minutes for Microsoft Fabric tenant setting changes to propagate across your tenant.

---

### Part 5: Grant Workspace Access in Power BI Service

Enabling tenant API permissions allows the Service Principal to talk to Microsoft's APIs, but it still cannot read any reports until you explicitly grant it access to each target workspace.

#### Step 15: Open your target workspace

In Power BI Service, click **Workspaces (1)** in the left rail and open the shared workspace containing the reports you want to display (for example, **Variabl worspace** **(2)**).

> **Important:** Service Principals cannot access **My workspace**. Make sure your reports and semantic models live inside a regular shared workspace.

![Power BI Service navigation highlighting Workspaces and the target shared workspace](/blog/power-bi-integration/sp-16-open-workspace.webp)

#### Step 16: Open Manage access

Inside your workspace, click **Manage access** in the top-right toolbar.

![Power BI workspace toolbar with the Manage access button highlighted](/blog/power-bi-integration/sp-17-workspace-manage-access.webp)

#### Step 17: Click Add people or groups

In the **Manage access** drawer on the right, click **+ Add people or groups**.

![Workspace Manage access drawer with the Add people or groups button highlighted](/blog/power-bi-integration/sp-18-manage-access-add-people.webp)

#### Step 18: Add your security group and assign a workspace role

1. Search for and select your security group (`Variabl security group Power BI integration`) — or add the Service Principal app directly **(1)**.
2. Open the role dropdown **(2)** and pick the appropriate workspace role.
3. Click **Add (3)**.

![Add people panel showing the security group selected, role dropdown, and Add button highlighted](/blog/power-bi-integration/sp-19-assign-workspace-role.webp)

> **Choosing the right workspace role:** Power BI defaults the dropdown to **Viewer** (as pictured above). However, generating App Owns Data embed tokens via the Power BI REST API typically requires **Member** or **Contributor** (or **Admin**) permissions on the workspace. If embed token generation fails with a permission error on **Viewer**, upgrade the security group's workspace role to **Member** (using the least privilege required for your embedding scenario).

#### Step 19: Confirm workspace access was saved

Power BI will display a green **Added** confirmation inside the drawer. Repeat Steps 15–19 for any other shared workspaces you want to broadcast to your screens.

![Confirmation panel showing the green Added checkmark after assigning workspace access](/blog/power-bi-integration/sp-20-workspace-added-confirm.webp)

---

### Part 6: Connect the Service Principal Inside Integrations

Now that Entra ID and Power BI are fully configured, connect your three credentials in the dashboard:

1. Return to **Integrations** and open the **Microsoft Power BI** card.
2. Switch to the **Integrate through Service Principal** tab (highlighted below).
3. Enter your **Microsoft Tenant ID**, **Application (Client) ID**, and **Client Secret (Value)**, then click **Connect Service Principal**.
4. Your credentials are encrypted at rest on the backend and never sent to TV players. Click **Browse Power BI content** to verify your workspaces appear and add live reports to your screen playlists.

![Integrations page highlighting the Integrate through Service Principal tab on the Microsoft Power BI card](/blog/power-bi-integration/sp-21-connect-in-variabl-tab.webp)

---

## Important Note on Workspace Capacity and Embedding

It is important to separate **API access** from **embedded report rendering**:

- Creating a Service Principal, enabling the tenant API setting, and granting workspace access enable your backend to authenticate and list workspaces/reports via the Power BI REST API.
- For a production **App Owns Data** embedded analytics deployment, Microsoft requires the target workspace to be backed by an eligible **dedicated capacity** — such as **Power BI Embedded (A1 SKU or higher)** or an eligible **Power BI Premium / Microsoft Fabric capacity**.
- Standard **Power BI Pro**, shared capacity, and **Premium Per User (PPU)** licenses should not be treated as interchangeable with dedicated Embedded capacity for production App Owns Data workloads (Microsoft provides a limited number of free embed tokens only for development and testing).

---

## Final Configuration Checklist

Before putting your wallboards into production with a Service Principal, verify every item below:

- [ ] Application registered in **Microsoft Entra ID → App registrations**
- [ ] Enterprise application (Service Principal) verified in the tenant
- [ ] **Application (client) ID** copied from Overview (not Object ID)
- [ ] **Directory (tenant) ID** copied from Overview
- [ ] Client secret generated and its **Value** (not Secret ID) stored securely on the backend
- [ ] Dedicated **Security** group created with **Assigned** membership
- [ ] Service Principal added to the security group and confirmed as Type **Service principal**
- [ ] Power BI **Admin portal → Tenant settings → Developer settings → Service principals can call Fabric public APIs** enabled for that specific security group and applied
- [ ] Security group (or Service Principal) added to each target **shared workspace** (not `My workspace`) with an appropriate role (**Member** / **Contributor** for embed tokens)
- [ ] Target workspace assigned to eligible dedicated capacity for production App Owns Data embedding
- [ ] Credentials connected in **Integrations → Microsoft Power BI → Integrate through Service Principal**

---

## Troubleshooting Quick Fixes

- **Authentication succeeds, but zero workspaces appear:** Your Service Principal has not been granted access to any shared workspace yet, or reports are sitting inside `My workspace`. Open a shared workspace → **Manage access** and add your security group, then refresh the Content Browser.
- **401 or 403 error calling Power BI APIs:** Confirm **Service principals can call Fabric public APIs** is enabled for the exact security group containing your Service Principal, and wait 10–15 minutes for tenant propagation.
- **Invalid client secret error:** Check that you pasted the secret **Value** rather than the **Secret ID**, and confirm the secret has not expired.
- **Embed token error on a valid workspace:** Check that your security group holds **Member** or **Contributor** access on the workspace and that you have not exceeded Microsoft's trial embed-token cap on a non-dedicated capacity workspace.

---

## Official Microsoft Documentation References

- [Quickstart: Register an application with the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app)
- [Apps & service principals in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity-platform/app-objects-and-service-principals)
- [Embed Power BI content with service principal and an application secret](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embed-service-principal)
- [What is the Microsoft Fabric admin portal?](https://learn.microsoft.com/en-us/fabric/admin/service-admin-portal)
