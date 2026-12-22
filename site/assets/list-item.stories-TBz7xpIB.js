import{r as m,j as a}from"./iframe-RWLuQ0a3.js";import{L as c}from"./list-item-BbUF2oZF.js";import{T as x}from"./target-BtSVdSRc.js";import{C as k}from"./chef-hat-zhhMzOXO.js";import{T as v}from"./text-DYLJZSRI.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-right-D82VFJ1j.js";import"./createLucideIcon-D8Rx1YoL.js";import"./useRender-D5bMo02X.js";import"./useRenderElement-D4yMunA_.js";import"./tooltip-C8dqvjVN.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-D6yFP6_I.js";import"./ReactStore-CySpTapN.js";import"./index-DCoMgvT_.js";import"./index-2-WZalbS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-zY6kwNI0.js";import"./useIsoLayoutEffect-CyikaVzG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D3YI_77A.js";import"./with-selector-UKznGIJp.js";import"./FloatingRootStore-WWJMNVBy.js";import"./useOpenChangeComplete-BZc_Q-hf.js";import"./useAnimationFrame-GGA6eLII.js";import"./useOnMount-4UcIsMnh.js";import"./useTimeout-C7OGoksD.js";import"./useTransitionStatus-BXeJyxnv.js";import"./store-C-9ZqDRu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CIn9AVQq.js";import"./useBaseUiId-DaUpx7IG.js";import"./safePolygon-BUmBwIyO.js";import"./useFocus-KudqZVOb.js";import"./usePopupHandleStore-Cjpfynhp.js";import"./FloatingPortalLite-De2rWjGr.js";import"./usePositioner-DybfV0wY.js";import"./DirectionContext-DMf1X8QK.js";const{expect:i,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,vt={title:"Design System Package/ListItem",component:c,args:{label:"Panel session notes"}},h={},b={args:{insetFocus:!0},parameters:{docs:{description:{story:"Use insetFocus for rows that meet the edges of a scrollable picker. Tab through the choices to see the complete outline. Enter or Space selects the focused row. Compact rails retain their extra clearance for the current item marker."}}},render:function({insetFocus:e}){const[t,n]=m.useState("Granola bites");return a.jsx("div",{children:["Granola bites","Rosemary crackers","Protein bar"].map(r=>a.jsx(c,{label:r,icon:x,description:"Assembly target",insetFocus:e,isActive:t===r,"aria-pressed":t===r,onClick:()=>n(r)},r))})},play:async({canvasElement:o})=>{const e=u(o).getAllByRole("button");if(e[0].focus(),await l.tab(),await i(e[1]).toHaveFocus(),await i(e[1]).toHaveAttribute("data-inset-focus"),e[1].getClientRects().length){const t=getComputedStyle(e[1]);await i(parseFloat(t.outlineWidth)).toBeGreaterThan(0),await i(parseFloat(t.outlineOffset)).toBe(-parseFloat(t.outlineWidth))}await l.keyboard("{Enter}"),await i(e[1]).toHaveAttribute("aria-pressed","true")}},f={parameters:{docs:{description:{story:"Use branches for a parent and its direct rows. Each row has its own action. The connectors follow the parent icon and end at each child’s midpoint. Hover a sibling to compare it with the current row, then activate it to move the selection."}}},render:function(){const[e,t]=m.useState("EmberFare Original"),n=(r,s)=>({label:r,icon:k,description:s,isActive:e===r,onClick:()=>t(r)});return a.jsx(c,{...n("EmberFare Original","Main recipe · 1 kg per batch"),branches:[a.jsx(c,{...n("Pea and onion patty","910 g · 91%")},"patty"),a.jsx(c,{...n("Smoky tomato glaze","90 g · 9%")},"glaze")]})},play:async({canvasElement:o})=>{const e=u(o),t=e.getByRole("button",{name:/EmberFare/}),n=e.getByRole("button",{name:/Pea and onion/}),r=e.getByRole("button",{name:/Smoky tomato/});await l.hover(n),await i(t).toHaveAttribute("aria-current","true"),await l.click(r),await i(r).toHaveAttribute("aria-current","true"),await i(t).not.toHaveAttribute("aria-current"),await l.hover(n)}},p=["Panel session notes","Shelf-life check","Sweetness benchmark"],w={args:{appearance:"rail",railInset:"spacious"},render:function({appearance:e,railInset:t}){const[n,r]=m.useState(p[0]);return a.jsx("div",{children:p.map(s=>a.jsx(c,{label:s,appearance:e,railInset:t,isActive:n===s,onClick:()=>r(s)},s))})},play:async({canvasElement:o})=>{const e=u(o),t=e.getByRole("button",{name:p[0]}),n=e.getByRole("button",{name:p[1]}),r=u(t).getByText(p[0]),s=()=>r.getBoundingClientRect().left-t.getBoundingClientRect().left,d=t.getClientRects().length>0&&t.dataset.railInset==="spacious";d&&await i(s()).toBe(24),await l.click(n),await i(n).toHaveAttribute("aria-current","true"),await i(t).not.toHaveAttribute("aria-current"),d&&await i(s()).toBe(24)}},g={args:{appearance:"rail",railInset:"compact"},parameters:{docs:{description:{story:"Compact rail rows use 16px side insets and 12px vertical padding. The current row keeps its leading mark on hover and press. Tab to inspect the inset focus ring, then use Enter or Space to change the current note. The host owns the selection."}}},render:function({appearance:e,railInset:t}){const[n,r]=m.useState(p[0]);return a.jsx("div",{children:p.map((s,d)=>a.jsx(c,{label:s,description:["Sensory panel","Week four","Tasting results"][d],appearance:e,railInset:t,isActive:n===s,onClick:()=>r(s)},s))})},play:async({canvasElement:o})=>{const e=u(o),t=e.getByRole("button",{current:!0}),n=e.getByRole("button",{name:/^Shelf-life check/});t.focus(),await l.tab(),await i(n).toHaveFocus(),await i(t).toHaveAttribute("aria-current","true"),await l.keyboard("{Enter}"),await i(n).toHaveAttribute("aria-current","true"),await i(t).not.toHaveAttribute("aria-current")}},y={parameters:{docs:{description:{story:"Use compact density on short action and result lists. A body label gives an action regular weight. Results keep the default title and description. Use the rail inset for rails."}}},render:function(){const[e,t]=m.useState("");return a.jsxs("div",{children:[a.jsx(v,{variant:"footnote",children:"Actions"}),a.jsx(c,{density:"compact",icon:x,label:a.jsx(v,{render:a.jsx("span",{}),variant:"body",children:"New recipe"}),onClick:()=>t("new"),isActive:e==="new"}),a.jsx(v,{variant:"footnote",children:"Results"}),a.jsx(c,{density:"compact",icon:k,label:"Oat drink",description:"Breakfast project",onClick:()=>t("oats"),isActive:e==="oats"}),a.jsx(c,{density:"compact",wrap:!0,label:a.jsx(v,{render:a.jsx("span",{}),variant:"body-compact",weight:"bold",children:"Oat flour"}),onClick:()=>t("flour"),isActive:e==="flour"})]})}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:"{}",...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    insetFocus: true
  },
  parameters: {
    docs: {
      description: {
        story: "Use insetFocus for rows that meet the edges of a scrollable picker. Tab through the choices to see the complete outline. Enter or Space selects the focused row. Compact rails retain their extra clearance for the current item marker."
      }
    }
  },
  render: function PickerExample({
    insetFocus
  }) {
    const [active, setActive] = useState("Granola bites");
    return <div>
        {["Granola bites", "Rosemary crackers", "Protein bar"].map(label => <ListItem key={label} label={label} icon={Target} description="Assembly target" insetFocus={insetFocus} isActive={active === label} aria-pressed={active === label} onClick={() => setActive(label)} />)}
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const rows = within(canvasElement).getAllByRole("button");
    rows[0].focus();
    await userEvent.tab();
    await expect(rows[1]).toHaveFocus();
    await expect(rows[1]).toHaveAttribute("data-inset-focus");
    if (rows[1].getClientRects().length) {
      const style = getComputedStyle(rows[1]);
      await expect(parseFloat(style.outlineWidth)).toBeGreaterThan(0);
      await expect(parseFloat(style.outlineOffset)).toBe(-parseFloat(style.outlineWidth));
    }
    await userEvent.keyboard("{Enter}");
    await expect(rows[1]).toHaveAttribute("aria-pressed", "true");
  }
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Use branches for a parent and its direct rows. Each row has its own action. The connectors follow the parent icon and end at each child’s midpoint. Hover a sibling to compare it with the current row, then activate it to move the selection."
      }
    }
  },
  render: function RecipeTreeExample() {
    const [active, setActive] = useState("EmberFare Original");
    const item = (name: string, detail: string) => ({
      label: name,
      icon: ChefHat,
      description: detail,
      isActive: active === name,
      onClick: () => setActive(name)
    });
    return <ListItem {...item("EmberFare Original", "Main recipe · 1 kg per batch")} branches={[<ListItem key="patty" {...item("Pea and onion patty", "910 g · 91%")} />, <ListItem key="glaze" {...item("Smoky tomato glaze", "90 g · 9%")} />]} />;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByRole("button", {
      name: /EmberFare/
    });
    const first = canvas.getByRole("button", {
      name: /Pea and onion/
    });
    const last = canvas.getByRole("button", {
      name: /Smoky tomato/
    });
    await userEvent.hover(first);
    await expect(root).toHaveAttribute("aria-current", "true");
    await userEvent.click(last);
    await expect(last).toHaveAttribute("aria-current", "true");
    await expect(root).not.toHaveAttribute("aria-current");
    await userEvent.hover(first);
  }
}`,...f.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "rail",
    railInset: "spacious"
  },
  render: function SelectionRailExample({
    appearance,
    railInset
  }) {
    const [active, setActive] = useState(notes[0]);
    return <div>
        {notes.map(label => <ListItem key={label} label={label} appearance={appearance} railInset={railInset} isActive={active === label} onClick={() => setActive(label)} />)}
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", {
      name: notes[0]
    });
    const next = canvas.getByRole("button", {
      name: notes[1]
    });
    const firstLabel = within(first).getByText(notes[0]);
    const inset = () => firstLabel.getBoundingClientRect().left - first.getBoundingClientRect().left;
    const hasSpaciousLayout = first.getClientRects().length > 0 && first.dataset.railInset === "spacious";
    if (hasSpaciousLayout) await expect(inset()).toBe(24);
    await userEvent.click(next);
    await expect(next).toHaveAttribute("aria-current", "true");
    await expect(first).not.toHaveAttribute("aria-current");
    if (hasSpaciousLayout) await expect(inset()).toBe(24);
  }
}`,...w.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "rail",
    railInset: "compact"
  },
  parameters: {
    docs: {
      description: {
        story: "Compact rail rows use 16px side insets and 12px vertical padding. The current row keeps its leading mark on hover and press. Tab to inspect the inset focus ring, then use Enter or Space to change the current note. The host owns the selection."
      }
    }
  },
  render: function CompactRailExample({
    appearance,
    railInset
  }) {
    const [active, setActive] = useState(notes[0]);
    return <div>
        {notes.map((label, index) => <ListItem key={label} label={label} description={["Sensory panel", "Week four", "Tasting results"][index]} appearance={appearance} railInset={railInset} isActive={active === label} onClick={() => setActive(label)} />)}
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const first = canvas.getByRole("button", {
      current: true
    });
    const second = canvas.getByRole("button", {
      name: /^Shelf-life check/
    });
    first.focus();
    await userEvent.tab();
    await expect(second).toHaveFocus();
    await expect(first).toHaveAttribute("aria-current", "true");
    await userEvent.keyboard("{Enter}");
    await expect(second).toHaveAttribute("aria-current", "true");
    await expect(first).not.toHaveAttribute("aria-current");
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Use compact density on short action and result lists. A body label gives an action regular weight. Results keep the default title and description. Use the rail inset for rails."
      }
    }
  },
  render: function CompactExample() {
    const [active, setActive] = useState("");
    return <div>
        <Text variant="footnote">Actions</Text>
        <ListItem density="compact" icon={Target} label={<Text render={<span />} variant="body">
              New recipe
            </Text>} onClick={() => setActive("new")} isActive={active === "new"} />
        <Text variant="footnote">Results</Text>
        <ListItem density="compact" icon={ChefHat} label="Oat drink" description="Breakfast project" onClick={() => setActive("oats")} isActive={active === "oats"} />
        <ListItem density="compact" wrap label={<Text render={<span />} variant="body-compact" weight="bold">
              Oat flour
            </Text>} onClick={() => setActive("flour")} isActive={active === "flour"} />
      </div>;
  }
}`,...y.parameters?.docs?.source}}};const ht=["Default","PickerResults","RecipeTree","SelectionRail","CompactRail","CompactResults"];export{g as CompactRail,y as CompactResults,h as Default,b as PickerResults,f as RecipeTree,w as SelectionRail,ht as __namedExportsOrder,vt as default};
