import{r as g,j as m}from"./iframe-BJPhTSVj.js";import{L as f}from"./list-item-DHkEi2YF.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-right-B55ITK7J.js";import"./createLucideIcon-CH0PnAE3.js";import"./useRender-Cs-Hjgoe.js";import"./useRenderElement-C3-wVARa.js";const{expect:s,userEvent:d,within:v}=__STORYBOOK_MODULE_TEST__,A={title:"Design System Package/ListItem",component:f,args:{label:"Panel session notes"}},l={},r=["Panel session notes","Shelf-life check","Sweetness benchmark"],p={args:{appearance:"rail",railInset:"spacious"},render:function({appearance:n,railInset:e}){const[a,o]=g.useState(r[0]);return m.jsx("div",{children:r.map(t=>m.jsx(f,{label:t,appearance:n,railInset:e,isActive:a===t,onClick:()=>o(t)},t))})},play:async({canvasElement:i})=>{const n=v(i),e=n.getByRole("button",{name:r[0]}),a=n.getByRole("button",{name:r[1]}),o=v(e).getByText(r[0]),t=()=>o.getBoundingClientRect().left-e.getBoundingClientRect().left,c=e.getClientRects().length>0&&e.dataset.railInset==="spacious";c&&await s(t()).toBe(24),await d.click(a),await s(a).toHaveAttribute("aria-current","true"),await s(e).not.toHaveAttribute("aria-current"),c&&await s(t()).toBe(24)}},u={args:{appearance:"rail",railInset:"compact"},parameters:{docs:{description:{story:"Compact rail rows use 16px side insets and 12px vertical padding. The current row keeps its leading mark on hover and press. Tab to inspect the inset focus ring, then use Enter or Space to change the current note. The host owns the selection."}}},render:function({appearance:n,railInset:e}){const[a,o]=g.useState(r[0]);return m.jsx("div",{children:r.map((t,c)=>m.jsx(f,{label:t,description:["Sensory panel","Week four","Tasting results"][c],appearance:n,railInset:e,isActive:a===t,onClick:()=>o(t)},t))})},play:async({canvasElement:i})=>{const n=v(i),e=n.getByRole("button",{current:!0}),a=n.getByRole("button",{name:/^Shelf-life check/});e.focus(),await d.tab(),await s(a).toHaveFocus(),await s(e).toHaveAttribute("aria-current","true"),await d.keyboard("{Enter}"),await s(a).toHaveAttribute("aria-current","true"),await s(e).not.toHaveAttribute("aria-current")}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};const B=["Default","SelectionRail","CompactRail"];export{u as CompactRail,l as Default,p as SelectionRail,B as __namedExportsOrder,A as default};
