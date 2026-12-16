import{j as e,r as l}from"./iframe-DlB6GblJ.js";import{E as t}from"./empty-state-Cj05YUH6.js";import{c as u}from"./createLucideIcon-DVgpt0Mg.js";import{I as y}from"./inbox-CZTYL-4o.js";import{M as a}from"./message-square-BeIiR4wo.js";import{B as c}from"./button-CdH3y5_z.js";import{C as h}from"./circle-plus-BDUGBRpE.js";import{C as g}from"./copy-DbT0RdGp.js";import{T as f}from"./target-BBpYZoJ1.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-CEPid0a2.js";import"./Button-Dd0f3bTV.js";import"./useButton-DF5-HS7a.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BOZQAQpi.js";import"./useRenderElement-rLyO6dM9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Bb2qm2LB.js";const x=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],j=u("file-search",x),d=e.jsx(c,{emphasis:"secondary",children:"New chat"}),m=["neutral","positive","caution","info","accent"],H={title:"Design System Package/EmptyState",component:t,parameters:{controls:{include:["icon","tone","title","headingLevel","description","action"]}},args:{icon:"chat",title:"No messages yet",description:"Start a conversation to see messages here.",action:"button"},argTypes:{icon:{control:"inline-radio",options:["none","chat","inbox","search"],mapping:{none:void 0,chat:e.jsx(a,{}),inbox:e.jsx(y,{}),search:e.jsx(j,{})}},tone:{control:"inline-radio",options:m},title:{control:"text"},headingLevel:{control:"inline-radio",options:[2,3,4,5,6]},description:{control:"text"},action:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:d}}}},r={},s={render:o=>e.jsxs("div",{className:"pf-empty-state-story-row",children:[e.jsx(t,{...o,icon:e.jsx(a,{}),action:d}),e.jsx(t,{...o,icon:e.jsx(a,{}),action:void 0}),e.jsx(t,{...o,icon:void 0,description:void 0,action:void 0})]})},i={render:o=>e.jsx("div",{className:"pf-empty-state-story-row",children:m.map(p=>l.createElement(t,{...o,key:p,icon:e.jsx(a,{}),tone:p,action:void 0}))})},n={parameters:{controls:{disable:!0},docs:{description:{story:"When no target applies, offer a new spec and an independent copy. Omit the action slot for read-only recipes."}}},render:()=>e.jsx(t,{icon:e.jsx(f,{}),tone:"info",title:"No target spec yet",description:"Set goals for ingredients, nutrition and other recipe requirements.",action:e.jsxs(e.Fragment,{children:[e.jsxs(c,{emphasis:"secondary",children:[e.jsx(h,{"aria-hidden":!0}),"Create new"]}),e.jsxs(c,{emphasis:"secondary",children:[e.jsx(g,{"aria-hidden":!0}),"Copy existing"]})]})})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      <EmptyState {...args} icon={<MessageSquare />} action={newChatAction} />
      <EmptyState {...args} icon={<MessageSquare />} action={undefined} />
      <EmptyState {...args} icon={undefined} description={undefined} action={undefined} />
    </div>
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      {tones.map(tone => <EmptyState {...args} key={tone} icon={<MessageSquare />} tone={tone} action={undefined} />)}
    </div>
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "When no target applies, offer a new spec and an independent copy. Omit the action slot for read-only recipes."
      }
    }
  },
  render: () => <EmptyState icon={<Target />} tone="info" title="No target spec yet" description="Set goals for ingredients, nutrition and other recipe requirements." action={<>
          <Button emphasis="secondary">
            <CirclePlus aria-hidden />
            Create new
          </Button>
          <Button emphasis="secondary">
            <Copy aria-hidden />
            Copy existing
          </Button>
        </>} />
}`,...n.parameters?.docs?.source},description:{story:"Keep both starting points in the wrapping action slot. The host owns the editor and picker.",...n.parameters?.docs?.description}}};const W=["Playground","Slots","Tones","RecipeTargets"];export{r as Playground,n as RecipeTargets,s as Slots,i as Tones,W as __namedExportsOrder,H as default};
