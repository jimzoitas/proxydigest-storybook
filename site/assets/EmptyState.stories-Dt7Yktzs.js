import{j as t,r as h}from"./iframe-DEU6feR7.js";/* empty css                      */import{E as c}from"./EmptyState-CpYMNPJ1.js";import{I as p}from"./inbox-CE54zKP6.js";import{S as f}from"./search-D9638hbn.js";import{P as g}from"./package-DSJgsB-E.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./GradientButton-BWNbfysI.js";import"./button-CwlFlhWy.js";import"./index-B8k91cqS.js";import"./slot-DRXmz2JE.js";import"./useRender-B8yt_rVq.js";import"./useRenderElement-BkwgBjv5.js";import"./Indicator-DH0TNpPd.js";import"./Button-DnB8FwQv.js";import"./useButton-D0JKX7xW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-eFirgy1f.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Co85YF5g.js";import"./createLucideIcon-BWTJZ1Gi.js";import"./empty-state-illustration-BtavFlNl.js";const{expect:x,fn:y,userEvent:S,within:b}=__STORYBOOK_MODULE_TEST__,d={Inbox:p,Package:g,Search:f},l=["neutral","positive","caution","info","accent"];function v({iconName:e,...o}){const[m,u]=h.useState(!1);return t.jsxs(t.Fragment,{children:[t.jsx(c,{...o,icon:d[e],onAction:o.onAction?()=>{u(!0),o.onAction?.()}:void 0}),t.jsx("p",{role:"status",children:m?"Action requested":"Ready"})]})}const K={title:"Components/Feedback/Empty state",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"Reusable centered empty-content state with a Lucide icon, title, optional description, children and the existing gradient CTA. The action renders only when actionLabel and onAction are both supplied. The tone sets the icon and its frame. Choose neutral, positive, caution, info or accent. Existing iconColorClass and iconBgClass overrides take precedence on their respective parts. A separate TableEmptyState exists for table-specific contexts and is documented within Data Grid."}},controls:{include:["iconName","tone","title","description","actionLabel"]}},args:{icon:p,iconName:"Inbox",tone:"neutral",title:"No items yet",description:"Add the first item to start this collection.",actionLabel:"Add item",onAction:y()},argTypes:{icon:{control:!1},tone:{control:"inline-radio",options:l},iconName:{name:"Icon",control:"inline-radio",options:Object.keys(d)},title:{control:"text"},description:{control:"text"},actionLabel:{control:"text"}},render:e=>t.jsx(v,{...e})},n={play:async({canvasElement:e})=>{const o=b(e);await S.click(o.getByRole("button",{name:"Add item"})),await x(o.getByRole("status")).toHaveTextContent("Action requested")}},r={args:{actionLabel:void 0,onAction:void 0}},a={args:{iconName:"Search",title:"No matches",description:"Try another search or adjust the filters.",actionLabel:"Clear filters"}},s={args:{children:t.jsx("p",{className:"pf-story-note",children:"Supported files: CSV and XLSX."})}},i={parameters:{controls:{disable:!0}},render:()=>t.jsx("div",{className:"pf-story-wrapping-actions",children:l.map(e=>t.jsx(c,{icon:p,tone:e,title:e.charAt(0).toUpperCase()+e.slice(1)},e))})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Add item"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Action requested");
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    actionLabel: undefined,
    onAction: undefined
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    iconName: "Search",
    title: "No matches",
    description: "Try another search or adjust the filters.",
    actionLabel: "Clear filters"
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    children: <p className="pf-story-note">Supported files: CSV and XLSX.</p>
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-story-wrapping-actions">
      {tones.map(tone => <EmptyState key={tone} icon={Inbox} tone={tone} title={tone.charAt(0).toUpperCase() + tone.slice(1)} />)}
    </div>
}`,...i.parameters?.docs?.source}}};const M=["Playground","NoAction","NoResults","WithSupportingContent","IconTones"];export{i as IconTones,r as NoAction,a as NoResults,n as Playground,s as WithSupportingContent,M as __namedExportsOrder,K as default};
