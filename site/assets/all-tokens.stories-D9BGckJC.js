import{j as w}from"./iframe-Dl1lDpzy.js";import{T as m}from"./token-explorer-C_ygC1w9.js";import{t as r,a as k}from"./token-data-BZpgyAp2.js";import"./preload-helper-PPVm8Dsz.js";import"./token-specimen-BSQIRLyu.js";/* empty css                       */import"./copy-BpOm71SP.js";const{expect:e,userEvent:a,within:s}=__STORYBOOK_MODULE_TEST__,T={title:"Migration audit/Token registry",id:"migration-audit-token-registry-all-tokens",component:m,tags:["autodocs"],args:{initialTier:"all"},parameters:{layout:"fullscreen",controls:{disable:!0},docs:{page:()=>w.jsx(m,{initialTier:"all"})}}},i={},c={name:"Search and category anchors",play:async({canvasElement:n})=>{const t=s(n);await e(t.queryByRole("button",{name:"Previous tokens"})).not.toBeInTheDocument(),await e(t.queryByRole("button",{name:"Next tokens"})).not.toBeInTheDocument(),await e(n.querySelectorAll(".pf-token-card")).toHaveLength(r.length),await e(t.getByRole("button",{name:"All tokens"})).toHaveAttribute("aria-pressed","true");const l=s(t.getByRole("navigation",{name:"Token categories"})).getAllByRole("link")[1],g=l.getAttribute("href")?.slice(1);if(!g)throw new Error("Category navigation must target a section heading");await a.click(l),await e(document.getElementById(g)).toHaveFocus(),await e(n.querySelectorAll(".pf-token-card")).toHaveLength(r.length),await a.click(t.getByRole("button",{name:"Groups"})),await e(n.querySelectorAll(".pf-token-card")).toHaveLength(r.filter(p=>p.tier==="group").length);const y=t.getByRole("textbox",{name:"Search tokens"});await a.click(y),await a.paste("--group-trigger-color-fill-background"),await a.click(t.getByRole("button",{name:"Inspect --group-trigger-color-fill-background"}));const o=s(t.getByRole("complementary",{name:"Token details"})),u=k.get("--group-trigger-color-fill-background")?.semantic;if(!u)throw new Error("Trigger background must reference a canonical semantic choice");await e(o.getByRole("button",{name:u})).toBeVisible(),await e(o.getByText("Compatibility utility key")).toBeVisible(),await e(o.getByText("Existing Tailwind compatibility classes")).toBeVisible(),await e(o.getByText("bg-bg-trigger-background")).toBeVisible(),await a.clear(t.getByRole("textbox",{name:"Search tokens"})),await a.paste("no-such-source-token"),await e(t.getByText("No matching tokens")).toBeVisible(),await a.click(t.getByRole("button",{name:"Clear filters"})),await e(t.queryByText("No matching tokens")).not.toBeInTheDocument(),await a.click(t.getByRole("button",{name:"All tokens"})),await e(n.querySelectorAll(".pf-token-card")).toHaveLength(r.length)}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Search and category anchors",
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("button", {
      name: "Previous tokens"
    })).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button", {
      name: "Next tokens"
    })).not.toBeInTheDocument();
    await expect(canvasElement.querySelectorAll(".pf-token-card")).toHaveLength(tokenRows.length);
    await expect(canvas.getByRole("button", {
      name: "All tokens"
    })).toHaveAttribute("aria-pressed", "true");
    const categories = within(canvas.getByRole("navigation", {
      name: "Token categories"
    }));
    const category = categories.getAllByRole("link")[1];
    const targetId = category.getAttribute("href")?.slice(1);
    if (!targetId) throw new Error("Category navigation must target a section heading");
    await userEvent.click(category);
    await expect(document.getElementById(targetId)).toHaveFocus();
    await expect(canvasElement.querySelectorAll(".pf-token-card")).toHaveLength(tokenRows.length);
    await userEvent.click(canvas.getByRole("button", {
      name: "Groups"
    }));
    await expect(canvasElement.querySelectorAll(".pf-token-card")).toHaveLength(tokenRows.filter(row => row.tier === "group").length);
    const search = canvas.getByRole("textbox", {
      name: "Search tokens"
    });
    await userEvent.click(search);
    // Exercise the search with a real paste rather than rerendering the entire
    // registry for every character in a long CSS identifier.
    await userEvent.paste("--group-trigger-color-fill-background");
    await userEvent.click(canvas.getByRole("button", {
      name: "Inspect --group-trigger-color-fill-background"
    }));
    const details = within(canvas.getByRole("complementary", {
      name: "Token details"
    }));
    const semantic = tokenByName.get("--group-trigger-color-fill-background")?.semantic;
    if (!semantic) throw new Error("Trigger background must reference a canonical semantic choice");
    await expect(details.getByRole("button", {
      name: semantic
    })).toBeVisible();
    await expect(details.getByText("Compatibility utility key")).toBeVisible();
    await expect(details.getByText("Existing Tailwind compatibility classes")).toBeVisible();
    await expect(details.getByText("bg-bg-trigger-background")).toBeVisible();
    await userEvent.clear(canvas.getByRole("textbox", {
      name: "Search tokens"
    }));
    await userEvent.paste("no-such-source-token");
    await expect(canvas.getByText("No matching tokens")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear filters"
    }));
    await expect(canvas.queryByText("No matching tokens")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", {
      name: "All tokens"
    }));
    await expect(canvasElement.querySelectorAll(".pf-token-card")).toHaveLength(tokenRows.length);
  }
}`,...c.parameters?.docs?.source}}};const E=["Browse","SearchAndPaginate"];export{i as Browse,c as SearchAndPaginate,E as __namedExportsOrder,T as default};
