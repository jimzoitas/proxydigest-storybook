import{r as w,j as o}from"./iframe-Blf-cEp-.js";import{L as u}from"./list-item-BcJ1RUkU.js";import{T as f}from"./target-DUvMwKJm.js";import{C as y}from"./chef-hat-puuke9xP.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-right-B8e3VT_E.js";import"./createLucideIcon-5dgP6OuR.js";import"./useRender-CE8ZORXh.js";import"./useRenderElement-CQd3PZbv.js";const{expect:r,userEvent:c,within:p}=__STORYBOOK_MODULE_TEST__,I={title:"Design System Package/ListItem",component:u,args:{label:"Panel session notes"}},d={},v={args:{insetFocus:!0},parameters:{docs:{description:{story:"Use insetFocus for rows that meet the edges of a scrollable picker. Tab through the choices to see the complete outline. Enter or Space selects the focused row. Compact rails retain their extra clearance for the current item marker."}}},render:function({insetFocus:t}){const[e,a]=w.useState("Granola bites");return o.jsx("div",{children:["Granola bites","Rosemary crackers","Protein bar"].map(n=>o.jsx(u,{label:n,icon:f,description:"Assembly target",insetFocus:t,isActive:e===n,"aria-pressed":e===n,onClick:()=>a(n)},n))})},play:async({canvasElement:i})=>{const t=p(i).getAllByRole("button");if(t[0].focus(),await c.tab(),await r(t[1]).toHaveFocus(),await r(t[1]).toHaveAttribute("data-inset-focus"),t[1].getClientRects().length){const e=getComputedStyle(t[1]);await r(parseFloat(e.outlineWidth)).toBeGreaterThan(0),await r(parseFloat(e.outlineOffset)).toBe(-parseFloat(e.outlineWidth))}await c.keyboard("{Enter}"),await r(t[1]).toHaveAttribute("aria-pressed","true")}},h={parameters:{docs:{description:{story:"Use branches for a parent and its direct rows. Each row has its own action. The connectors follow the parent icon and end at each child’s midpoint. Hover a sibling to compare it with the current row, then activate it to move the selection."}}},render:function(){const[t,e]=w.useState("EmberFare Original"),a=(n,s)=>({label:n,icon:y,description:s,isActive:t===n,onClick:()=>e(n)});return o.jsx(u,{...a("EmberFare Original","Main recipe · 1 kg per batch"),branches:[o.jsx(u,{...a("Pea and onion patty","910 g · 91%")},"patty"),o.jsx(u,{...a("Smoky tomato glaze","90 g · 9%")},"glaze")]})},play:async({canvasElement:i})=>{const t=p(i),e=t.getByRole("button",{name:/EmberFare/}),a=t.getByRole("button",{name:/Pea and onion/}),n=t.getByRole("button",{name:/Smoky tomato/});await c.hover(a),await r(e).toHaveAttribute("aria-current","true"),await c.click(n),await r(n).toHaveAttribute("aria-current","true"),await r(e).not.toHaveAttribute("aria-current"),await c.hover(a)}},l=["Panel session notes","Shelf-life check","Sweetness benchmark"],b={args:{appearance:"rail",railInset:"spacious"},render:function({appearance:t,railInset:e}){const[a,n]=w.useState(l[0]);return o.jsx("div",{children:l.map(s=>o.jsx(u,{label:s,appearance:t,railInset:e,isActive:a===s,onClick:()=>n(s)},s))})},play:async({canvasElement:i})=>{const t=p(i),e=t.getByRole("button",{name:l[0]}),a=t.getByRole("button",{name:l[1]}),n=p(e).getByText(l[0]),s=()=>n.getBoundingClientRect().left-e.getBoundingClientRect().left,m=e.getClientRects().length>0&&e.dataset.railInset==="spacious";m&&await r(s()).toBe(24),await c.click(a),await r(a).toHaveAttribute("aria-current","true"),await r(e).not.toHaveAttribute("aria-current"),m&&await r(s()).toBe(24)}},g={args:{appearance:"rail",railInset:"compact"},parameters:{docs:{description:{story:"Compact rail rows use 16px side insets and 12px vertical padding. The current row keeps its leading mark on hover and press. Tab to inspect the inset focus ring, then use Enter or Space to change the current note. The host owns the selection."}}},render:function({appearance:t,railInset:e}){const[a,n]=w.useState(l[0]);return o.jsx("div",{children:l.map((s,m)=>o.jsx(u,{label:s,description:["Sensory panel","Week four","Tasting results"][m],appearance:t,railInset:e,isActive:a===s,onClick:()=>n(s)},s))})},play:async({canvasElement:i})=>{const t=p(i),e=t.getByRole("button",{current:!0}),a=t.getByRole("button",{name:/^Shelf-life check/});e.focus(),await c.tab(),await r(a).toHaveFocus(),await r(e).toHaveAttribute("aria-current","true"),await c.keyboard("{Enter}"),await r(a).toHaveAttribute("aria-current","true"),await r(e).not.toHaveAttribute("aria-current")}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};const L=["Default","PickerResults","RecipeTree","SelectionRail","CompactRail"];export{g as CompactRail,d as Default,v as PickerResults,h as RecipeTree,b as SelectionRail,L as __namedExportsOrder,I as default};
