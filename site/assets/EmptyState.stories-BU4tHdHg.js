import{j as t,r as h}from"./iframe-DZlfZxgh.js";/* empty css                      */import{E as c}from"./EmptyState-mScTZqYV.js";import{I as p}from"./inbox-CbsqxhLv.js";import{S as f}from"./search-B9cHX9tr.js";import{P as g}from"./package-qtK_3NgT.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./GradientButton-DfaNPUYq.js";import"./button-FbN0dqQt.js";import"./index-B8k91cqS.js";import"./slot-BABQliNN.js";import"./useRender-BCDGkYrN.js";import"./useRenderElement-BatM94ws.js";import"./Indicator-q_xynnaA.js";import"./Button-_KlEvkjk.js";import"./useButton-0adXIdgO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dooa_KMi.js";import"./createLucideIcon-DvlpatdI.js";import"./empty-state-illustration-BwFVKc-5.js";const{expect:x,fn:y,userEvent:S,within:b}=__STORYBOOK_MODULE_TEST__,d={Inbox:p,Package:g,Search:f},l=["neutral","positive","caution","info","accent"];function v({iconName:e,...o}){const[m,u]=h.useState(!1);return t.jsxs(t.Fragment,{children:[t.jsx(c,{...o,icon:d[e],onAction:o.onAction?()=>{u(!0),o.onAction?.()}:void 0}),t.jsx("p",{role:"status",children:m?"Action requested":"Ready"})]})}const K={title:"Components/Feedback/Empty state",component:c,tags:["autodocs"],parameters:{docs:{description:{component:"Reusable centered empty-content state with a Lucide icon, title, optional description, children and the existing gradient CTA. The action renders only when actionLabel and onAction are both supplied. The tone sets the icon and its frame. Choose neutral, positive, caution, info or accent. Existing iconColorClass and iconBgClass overrides take precedence on their respective parts. A separate TableEmptyState exists for table-specific contexts and is documented within Data Grid."}},controls:{include:["iconName","tone","title","description","actionLabel"]}},args:{icon:p,iconName:"Inbox",tone:"neutral",title:"No items yet",description:"Add the first item to start this collection.",actionLabel:"Add item",onAction:y()},argTypes:{icon:{control:!1},tone:{control:"inline-radio",options:l},iconName:{name:"Icon",control:"inline-radio",options:Object.keys(d)},title:{control:"text"},description:{control:"text"},actionLabel:{control:"text"}},render:e=>t.jsx(v,{...e})},n={play:async({canvasElement:e})=>{const o=b(e);await S.click(o.getByRole("button",{name:"Add item"})),await x(o.getByRole("status")).toHaveTextContent("Action requested")}},r={args:{actionLabel:void 0,onAction:void 0}},a={args:{iconName:"Search",title:"No matches",description:"Try another search or adjust the filters.",actionLabel:"Clear filters"}},s={args:{children:t.jsx("p",{className:"pf-story-note",children:"Supported files: CSV and XLSX."})}},i={parameters:{controls:{disable:!0}},render:()=>t.jsx("div",{className:"pf-story-wrapping-actions",children:l.map(e=>t.jsx(c,{icon:p,tone:e,title:e.charAt(0).toUpperCase()+e.slice(1)},e))})};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
