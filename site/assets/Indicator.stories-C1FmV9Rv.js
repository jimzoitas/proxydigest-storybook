import{j as e}from"./iframe-DYGtioNv.js";/* empty css                      */import{I as i}from"./Indicator-B3J7QFkt.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";const{expect:d,within:l}=__STORYBOOK_MODULE_TEST__,y={title:"Components/Feedback/Indicator",component:i,tags:["autodocs"],parameters:{layout:"centered",controls:{include:["value","label"]},docs:{description:{component:["A compact, noninteractive count, short text label, or activity dot. Use it for unread counts, applied filters, or a small status cue. Unlike Status Indicator, it is not a labeled status pill; unlike Badge, it has no removal action. Button composes this actual Feedback component through its indicator prop.",`## API and visibility
value accepts a positive finite number, nonblank string, or true for a dot. Zero, negative/nonfinite numbers, blank strings, false and undefined render nothing. Counts are not capped or reformatted; the host supplies compact text such as 99+ when appropriate. Native span attributes and refs are forwarded. There is no children slot or internal state.`,`## Accessibility
Indicators are decorative and hidden from assistive technology unless label is supplied. A nonblank label exposes a named image; provide the meaning and count in that label. When a parent action already describes the count, omit label to avoid duplicate announcements. Dot color is never the only description. This is not a live region or an interactive target; the host owns announcements and actions.`,`## Anatomy and ownership
The count/text surface and its content, or the dot surface, are owned by Feedback. All dimensions, padding, typography, colors and pill corners use Feedback group → semantic → primitive tokens in Fundamental light and dark. Counts have a 16px minimum measure and 12px type, while dots measure 8px at the standard root size. Indicator lays out inline; the host owns its placement. Button uses its Trigger group only for the corner offset.`,`## Contract and acceptance
Indicator.contract.json defines IND-001–005. Indicator.test.tsx verifies absent values, count-to-dot transitions, labeling, forwarded attributes and refs. Button's indicator tests verify real composition, native activation, asChild links and loading. Browser measurements and theme evidence are recorded separately in docs/systemization/button-indicator-2026-11-10.md.`].join(`

`)}}},args:{value:3,label:"3 unread messages"},argTypes:{value:{control:{type:"select",labels:{false:"Hidden",true:"Dot"}},options:[!1,1,3,12,"99+",!0]},label:{control:"text",description:"Keep this meaning synchronized with value; leave blank when a parent already names the indicator."}}},a={},t={args:{value:12,label:"12 unread messages"},play:async({canvasElement:c})=>{await d(l(c).getByRole("img",{name:"12 unread messages"})).toHaveTextContent("12")}},n={args:{value:!0,label:"New activity"}},s={args:{value:"99+",label:"More than 99 unread messages"}},r={args:{value:0},play:async({canvasElement:c})=>{await d(c.querySelector(".pf-indicator")).toBeNull()}},o={render:()=>e.jsxs("div",{className:"pf-story-spacious-stack",children:[e.jsx("div",{children:e.jsx(i,{value:3,label:"3 unread messages","data-indicator-part":"count"})}),e.jsx("div",{children:e.jsx(i,{value:"99+",label:"More than 99 unread messages","data-indicator-part":"text"})}),e.jsx("div",{children:e.jsx(i,{value:!0,label:"New activity","data-indicator-part":"dot"})})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    value: 12,
    label: "12 unread messages"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("img", {
      name: "12 unread messages"
    })).toHaveTextContent("12");
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    value: true,
    label: "New activity"
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: "99+",
    label: "More than 99 unread messages"
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    value: 0
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector(".pf-indicator")).toBeNull();
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-story-spacious-stack">
      <div>
        <Indicator value={3} label="3 unread messages" data-indicator-part="count" />
      </div>
      <div>
        <Indicator value="99+" label="More than 99 unread messages" data-indicator-part="text" />
      </div>
      <div>
        <Indicator value label="New activity" data-indicator-part="dot" />
      </div>
    </div>
}`,...o.parameters?.docs?.source}}};const b=["Playground","Count","Dot","CompactText","Hidden","Anatomy"];export{o as Anatomy,s as CompactText,t as Count,n as Dot,r as Hidden,a as Playground,b as __namedExportsOrder,y as default};
