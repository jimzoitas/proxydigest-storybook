import{j as e,r as w}from"./iframe-snrmB4nh.js";import{E as r}from"./empty-state-D-MWShXH.js";import{E as b,a as S,I as E}from"./empty-state-illustration-C_uGbo6a.js";import{c as I}from"./createLucideIcon-DuQp4mt0.js";import{I as N}from"./inbox-kwBWx1J7.js";import{M as s}from"./message-square-_FYVOh2X.js";import{B as a}from"./button-B0QC-gPM.js";import{S as x}from"./sparkles-CmKq_M00.js";import{C as k}from"./circle-plus-C9E8ygqz.js";import{C}from"./copy-CqgmapnW.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-C9LQLtUe.js";import"./Button-D4un3TI7.js";import"./useButton-DmX1Tacp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BFc0fVzT.js";import"./useRenderElement-BMqBeobL.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DayO175s.js";const T=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],q=I("file-search",T),f=["recipe-photos","projects","recipes","ideas","documents","people","search","messages","ingredients","products","analytics","reports","instructions","tasks","activity","collection","equipment","process","specifications"],v=e.jsx(a,{emphasis:"secondary",children:"New chat"}),j=["neutral","positive","caution","info","accent"],Z={title:"Design System Package/EmptyState",component:r,parameters:{controls:{include:["icon","illustration","size","surface","tone","title","headingLevel","description","action"]}},args:{icon:"chat",title:"No messages yet",description:"Start a conversation to see messages here.",action:"button"},argTypes:{surface:{control:"inline-radio",options:["transparent","secondary"]},size:{control:"inline-radio",options:["default","compact"]},illustration:{control:"select",options:["none",...f],mapping:{none:void 0}},icon:{control:"inline-radio",options:["none","chat","inbox","search"],mapping:{none:void 0,chat:e.jsx(s,{}),inbox:e.jsx(N,{}),search:e.jsx(q,{})}},tone:{control:"inline-radio",options:j},title:{control:"text"},headingLevel:{control:"inline-radio",options:[2,3,4,5,6]},description:{control:"text"},action:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:v}}}},m={},o={parameters:{controls:{disable:!0},docs:{description:{story:"The recipe photo prints replace the icon. Show one Generate with AI action for editors and omit it for read-only access. If an earlier image set has no usable photos, keep View image set available for recovery."}}},render:()=>e.jsx(r,{illustration:"recipe-photos",title:"No photos yet",description:"Turn your recipe into a set of product photos.",action:e.jsxs(a,{intent:"proxy-ai",children:[e.jsx(x,{"aria-hidden":!0}),"Generate with AI"]})})},u={render:t=>e.jsxs("div",{className:"pf-empty-state-story-row",children:[e.jsx(r,{...t,icon:e.jsx(s,{}),action:v}),e.jsx(r,{...t,icon:e.jsx(s,{}),action:void 0}),e.jsx(r,{...t,icon:void 0,description:void 0,action:void 0})]})},y={render:t=>e.jsx("div",{className:"pf-empty-state-story-row",children:j.map(g=>w.createElement(r,{...t,key:g,icon:e.jsx(s,{}),tone:g,action:void 0}))})},n={args:{illustration:"analytics",title:"No nutrient measurements are available for this view.",description:void 0,action:void 0}},i={parameters:{controls:{disable:!0},docs:{description:{story:"When no target applies, offer a new spec and an independent copy. Omit the action slot for read-only recipes."}}},render:()=>e.jsx(r,{illustration:"specifications",tone:"info",title:"No target spec yet",description:"Set goals for ingredients, nutrition and other recipe requirements.",action:e.jsxs(e.Fragment,{children:[e.jsxs(a,{emphasis:"secondary",children:[e.jsx(k,{"aria-hidden":!0}),"Create new"]}),e.jsxs(a,{emphasis:"secondary",children:[e.jsx(C,{"aria-hidden":!0}),"Copy existing"]})]})})},c={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-empty-state-story-row",children:f.map(t=>e.jsx(r,{illustration:t,title:t},t))})},p={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-empty-state-story-row",children:f.map(t=>e.jsx(r,{illustration:t,size:"compact",surface:"secondary",title:t},t))})},d={render:()=>e.jsx(r,{size:"compact",illustration:"search",title:"No matching recipes",description:"Try another name or clear the filters.",action:e.jsx(a,{emphasis:"secondary",children:"Clear filters"})})},l={render:()=>e.jsxs("div",{className:"pf-empty-state-story-row",children:[e.jsx(b,{name:"projects"}),e.jsx(S,{name:"messages",children:e.jsx(s,{"aria-hidden":!0})}),e.jsx(E,{children:e.jsx(S,{size:"compact",name:"messages",children:e.jsx(s,{"aria-hidden":!0})})})]})},h={parameters:{controls:{disable:!0}},render:()=>e.jsx(r,{illustration:"reports",title:"No feasibility reports yet",description:"Review this recipe’s ingredients and process with Proxy AI to spot gaps and plan what to test next.",action:e.jsxs(a,{intent:"proxy-ai",children:[e.jsx(x,{"aria-hidden":!0}),"Generate report"]})})};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"{}",...m.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source},description:{story:"Place the primary action beside the message. Keep the artwork for viewers.",...o.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      <EmptyState {...args} icon={<MessageSquare />} action={newChatAction} />
      <EmptyState {...args} icon={<MessageSquare />} action={undefined} />
      <EmptyState {...args} icon={undefined} description={undefined} action={undefined} />
    </div>
}`,...u.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      {tones.map(tone => <EmptyState {...args} key={tone} icon={<MessageSquare />} tone={tone} action={undefined} />)}
    </div>
}`,...y.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    illustration: "analytics",
    title: "No nutrient measurements are available for this view.",
    description: undefined,
    action: undefined
  }
}`,...n.parameters?.docs?.source},description:{story:`The chart floats just above a warm oval that fades into the host surface.
The arrow and bars keep clear of the frame at both artwork sizes.`,...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
  render: () => <EmptyState illustration="specifications" tone="info" title="No target spec yet" description="Set goals for ingredients, nutrition and other recipe requirements." action={<>
          <Button emphasis="secondary">
            <CirclePlus aria-hidden />
            Create new
          </Button>
          <Button emphasis="secondary">
            <Copy aria-hidden />
            Copy existing
          </Button>
        </>} />
}`,...i.parameters?.docs?.source},description:{story:"Keep both starting points in the wrapping action slot. The host owns the editor and picker.",...i.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-empty-state-story-row">
      {emptyStateIllustrations.map(name => <EmptyState key={name} illustration={name} title={name} />)}
    </div>
}`,...c.parameters?.docs?.source},description:{story:"The same exported artwork can lead an EmptyState or an existing panel.",...c.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-empty-state-story-row">
      {emptyStateIllustrations.map(name => <EmptyState key={name} illustration={name} size="compact" surface="secondary" title={name} />)}
    </div>
}`,...p.parameters?.docs?.source},description:{story:"The same scenes use a quiet neutral palette in adjacent panels.",...p.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <EmptyState size="compact" illustration="search" title="No matching recipes" description="Try another name or clear the filters." action={<Button emphasis="secondary">Clear filters</Button>} />
}`,...d.parameters?.docs?.source},description:{story:"Compact artwork fits dialogs, filtered results and narrow sidebars.",...d.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-empty-state-story-row">
      <EmptyStateIllustration name="projects" />
      <EmptyStateIllustrationSlot name="messages">
        <MessageSquare aria-hidden />
      </EmptyStateIllustrationSlot>
      <IllustratedEmptyStates>
        <EmptyStateIllustrationSlot size="compact" name="messages">
          <MessageSquare aria-hidden />
        </EmptyStateIllustrationSlot>
      </IllustratedEmptyStates>
    </div>
}`,...l.parameters?.docs?.source},description:{story:"A shared host can preserve a legacy fallback until its parent opts in.",...l.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <EmptyState illustration="reports" title="No feasibility reports yet" description="Review this recipe’s ingredients and process with Proxy AI to spot gaps and plan what to test next." action={<Button intent="proxy-ai">
          <Sparkles aria-hidden />
          Generate report
        </Button>} />
}`,...h.parameters?.docs?.source}}};const $=["Playground","RecipePhotos","Slots","Tones","NutritionalSummary","RecipeTargets","IllustrationGallery","CompactGallery","Compact","SharedSlots","FeasibilityReports"];export{d as Compact,p as CompactGallery,h as FeasibilityReports,c as IllustrationGallery,n as NutritionalSummary,m as Playground,o as RecipePhotos,i as RecipeTargets,l as SharedSlots,u as Slots,y as Tones,$ as __namedExportsOrder,Z as default};
