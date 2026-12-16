import{j as e,r as h}from"./iframe-LvhQ-Ljz.js";import{E as t}from"./empty-state-BkC35_uA.js";import{c as u}from"./createLucideIcon-C_HGOirT.js";import{I as y}from"./inbox-BlU9imAl.js";import{M as c}from"./message-square-q6tW3pz_.js";import{B as p}from"./button-DT34c1EV.js";import{S as g}from"./sparkles-BXXHUm14.js";import{C as f}from"./circle-plus-yijQwyxz.js";import{C as x}from"./copy-DoMReYWu.js";import{T as S}from"./target-BryoF_5u.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-DCyqINGm.js";import"./Button-CX2AsAut.js";import"./useButton-CdWcE-8X.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CdD0lDKr.js";import"./useRenderElement-DWUvH-Wq.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-HQOAWOwb.js";const j=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],v=u("file-search",j),m=e.jsx(p,{emphasis:"secondary",children:"New chat"}),l=["neutral","positive","caution","info","accent"],K={title:"Design System Package/EmptyState",component:t,parameters:{controls:{include:["icon","illustration","tone","title","headingLevel","description","action"]}},args:{icon:"chat",title:"No messages yet",description:"Start a conversation to see messages here.",action:"button"},argTypes:{illustration:{control:"select",options:["none","recipe-photos"],mapping:{none:void 0}},icon:{control:"inline-radio",options:["none","chat","inbox","search"],mapping:{none:void 0,chat:e.jsx(c,{}),inbox:e.jsx(y,{}),search:e.jsx(v,{})}},tone:{control:"inline-radio",options:l},title:{control:"text"},headingLevel:{control:"inline-radio",options:[2,3,4,5,6]},description:{control:"text"},action:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:m}}}},s={},r={parameters:{controls:{disable:!0},docs:{description:{story:"The recipe photo prints replace the icon. Show one Generate with AI action for editors and omit it for read-only access. If an earlier image set has no usable photos, keep View image set available for recovery."}}},render:()=>e.jsx(t,{illustration:"recipe-photos",title:"No photos yet",description:"Turn your recipe into a set of product photos.",action:e.jsxs(p,{intent:"proxy-ai",children:[e.jsx(g,{"aria-hidden":!0}),"Generate with AI"]})})},i={render:o=>e.jsxs("div",{className:"pf-empty-state-story-row",children:[e.jsx(t,{...o,icon:e.jsx(c,{}),action:m}),e.jsx(t,{...o,icon:e.jsx(c,{}),action:void 0}),e.jsx(t,{...o,icon:void 0,description:void 0,action:void 0})]})},a={render:o=>e.jsx("div",{className:"pf-empty-state-story-row",children:l.map(d=>h.createElement(t,{...o,key:d,icon:e.jsx(c,{}),tone:d,action:void 0}))})},n={parameters:{controls:{disable:!0},docs:{description:{story:"When no target applies, offer a new spec and an independent copy. Omit the action slot for read-only recipes."}}},render:()=>e.jsx(t,{icon:e.jsx(S,{}),tone:"info",title:"No target spec yet",description:"Set goals for ingredients, nutrition and other recipe requirements.",action:e.jsxs(e.Fragment,{children:[e.jsxs(p,{emphasis:"secondary",children:[e.jsx(f,{"aria-hidden":!0}),"Create new"]}),e.jsxs(p,{emphasis:"secondary",children:[e.jsx(x,{"aria-hidden":!0}),"Copy existing"]})]})})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    },
    docs: {
      description: {
        story: "The recipe photo prints replace the icon. Show one Generate with AI action for editors and omit it for read-only access. If an earlier image set has no usable photos, keep View image set available for recovery."
      }
    }
  },
  render: () => <EmptyState illustration="recipe-photos" title="No photos yet" description="Turn your recipe into a set of product photos." action={<Button intent="proxy-ai">
          <Sparkles aria-hidden />
          Generate with AI
        </Button>} />
}`,...r.parameters?.docs?.source},description:{story:"Place the primary action beside the message. Keep the artwork for viewers.",...r.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      <EmptyState {...args} icon={<MessageSquare />} action={newChatAction} />
      <EmptyState {...args} icon={<MessageSquare />} action={undefined} />
      <EmptyState {...args} icon={undefined} description={undefined} action={undefined} />
    </div>
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      {tones.map(tone => <EmptyState {...args} key={tone} icon={<MessageSquare />} tone={tone} action={undefined} />)}
    </div>
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source},description:{story:"Keep both starting points in the wrapping action slot. The host owns the editor and picker.",...n.parameters?.docs?.description}}};const W=["Playground","RecipePhotos","Slots","Tones","RecipeTargets"];export{s as Playground,r as RecipePhotos,n as RecipeTargets,i as Slots,a as Tones,W as __namedExportsOrder,K as default};
