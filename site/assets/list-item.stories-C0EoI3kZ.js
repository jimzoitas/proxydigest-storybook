import{r as g,j as u}from"./iframe-DdmS-fNz.js";import{L as f}from"./list-item-DAQYWNxA.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-right-BqyyxOG4.js";import"./createLucideIcon-sZc0XTcT.js";import"./useRender-DRNtooV5.js";import"./useRenderElement-BMpJ4-5r.js";const{expect:i,userEvent:v,within:m}=__STORYBOOK_MODULE_TEST__,L={title:"Design System Package/ListItem",component:f,args:{label:"Panel session notes"}},o={},n=["Panel session notes","Shelf-life check","Sweetness benchmark"],r={args:{appearance:"rail",railInset:"spacious"},render:function({appearance:a,railInset:t}){const[s,c]=g.useState(n[0]);return u.jsx("div",{children:n.map(e=>u.jsx(f,{label:e,appearance:a,railInset:t,isActive:s===e,onClick:()=>c(e)},e))})},play:async({canvasElement:l})=>{const a=m(l),t=a.getByRole("button",{name:n[0]}),s=a.getByRole("button",{name:n[1]}),c=m(t).getByText(n[0]),e=()=>c.getBoundingClientRect().left-t.getBoundingClientRect().left,p=t.getClientRects().length>0&&t.dataset.railInset==="spacious";p&&await i(e()).toBe(24),await v.click(s),await i(s).toHaveAttribute("aria-current","true"),await i(t).not.toHaveAttribute("aria-current"),p&&await i(e()).toBe(24)}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const E=["Default","SelectionRail"];export{o as Default,r as SelectionRail,E as __namedExportsOrder,L as default};
