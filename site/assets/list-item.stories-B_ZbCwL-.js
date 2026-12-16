import{r as b,j as c}from"./iframe-8giiUca0.js";import{L as l}from"./list-item-Bg0utP4h.js";import{C as w}from"./chef-hat-DEY7WbDR.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-right-BJQBj4h2.js";import"./createLucideIcon-DLX_PaVS.js";import"./useRender-7qcEVVOd.js";import"./useRenderElement-D871uJlz.js";const{expect:i,userEvent:p,within:g}=__STORYBOOK_MODULE_TEST__,C={title:"Design System Package/ListItem",component:l,args:{label:"Panel session notes"}},m={},v={parameters:{docs:{description:{story:"Use branches for a parent and its direct rows. Each row has its own action. The connectors follow the parent icon and end at each child’s midpoint. Hover a sibling to compare it with the current row, then activate it to move the selection."}}},render:function(){const[a,e]=b.useState("EmberFare Original"),t=(r,n)=>({label:r,icon:w,description:n,isActive:a===r,onClick:()=>e(r)});return c.jsx(l,{...t("EmberFare Original","Main recipe · 1 kg per batch"),branches:[c.jsx(l,{...t("Pea and onion patty","910 g · 91%")},"patty"),c.jsx(l,{...t("Smoky tomato glaze","90 g · 9%")},"glaze")]})},play:async({canvasElement:s})=>{const a=g(s),e=a.getByRole("button",{name:/EmberFare/}),t=a.getByRole("button",{name:/Pea and onion/}),r=a.getByRole("button",{name:/Smoky tomato/});await p.hover(t),await i(e).toHaveAttribute("aria-current","true"),await p.click(r),await i(r).toHaveAttribute("aria-current","true"),await i(e).not.toHaveAttribute("aria-current"),await p.hover(t)}},o=["Panel session notes","Shelf-life check","Sweetness benchmark"],d={args:{appearance:"rail",railInset:"spacious"},render:function({appearance:a,railInset:e}){const[t,r]=b.useState(o[0]);return c.jsx("div",{children:o.map(n=>c.jsx(l,{label:n,appearance:a,railInset:e,isActive:t===n,onClick:()=>r(n)},n))})},play:async({canvasElement:s})=>{const a=g(s),e=a.getByRole("button",{name:o[0]}),t=a.getByRole("button",{name:o[1]}),r=g(e).getByText(o[0]),n=()=>r.getBoundingClientRect().left-e.getBoundingClientRect().left,u=e.getClientRects().length>0&&e.dataset.railInset==="spacious";u&&await i(n()).toBe(24),await p.click(t),await i(t).toHaveAttribute("aria-current","true"),await i(e).not.toHaveAttribute("aria-current"),u&&await i(n()).toBe(24)}},h={args:{appearance:"rail",railInset:"compact"},parameters:{docs:{description:{story:"Compact rail rows use 16px side insets and 12px vertical padding. The current row keeps its leading mark on hover and press. Tab to inspect the inset focus ring, then use Enter or Space to change the current note. The host owns the selection."}}},render:function({appearance:a,railInset:e}){const[t,r]=b.useState(o[0]);return c.jsx("div",{children:o.map((n,u)=>c.jsx(l,{label:n,description:["Sensory panel","Week four","Tasting results"][u],appearance:a,railInset:e,isActive:t===n,onClick:()=>r(n)},n))})},play:async({canvasElement:s})=>{const a=g(s),e=a.getByRole("button",{current:!0}),t=a.getByRole("button",{name:/^Shelf-life check/});e.focus(),await p.tab(),await i(t).toHaveFocus(),await i(e).toHaveAttribute("aria-current","true"),await p.keyboard("{Enter}"),await i(t).toHaveAttribute("aria-current","true"),await i(e).not.toHaveAttribute("aria-current")}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};const I=["Default","RecipeTree","SelectionRail","CompactRail"];export{h as CompactRail,m as Default,v as RecipeTree,d as SelectionRail,I as __namedExportsOrder,C as default};
