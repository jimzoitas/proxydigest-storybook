import{j as e,r as j}from"./iframe-IrDTGiWi.js";import{E as t}from"./empty-state-BafJMrxs.js";import{E as w,a as g,I as b}from"./empty-state-illustration-BioqhbLK.js";import{c as E}from"./createLucideIcon-CDeiKUBa.js";import{I}from"./inbox-B6rFPQYg.js";import{M as s}from"./message-square-Cqqz2JE1.js";import{B as o}from"./button-CeyALXJN.js";import{S as f}from"./sparkles-C1-NJxCm.js";import{C as N}from"./circle-plus-CXCnU7-m.js";import{C as k}from"./copy-CY7iNLJh.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./indicator-DMFvx-2A.js";import"./Button-BWLdQl3K.js";import"./useButton-CXhKe4zg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./useRenderElement-CPCQbTbF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B-5C-GSg.js";const C=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],T=E("file-search",C),S=["recipe-photos","projects","recipes","ideas","documents","people","search","messages","ingredients","products","analytics","reports","instructions","tasks","activity","collection","equipment","process","specifications"],x=e.jsx(o,{emphasis:"secondary",children:"New chat"}),v=["neutral","positive","caution","info","accent"],Y={title:"Design System Package/EmptyState",component:t,parameters:{controls:{include:["icon","illustration","size","tone","title","headingLevel","description","action"]}},args:{icon:"chat",title:"No messages yet",description:"Start a conversation to see messages here.",action:"button"},argTypes:{size:{control:"inline-radio",options:["default","compact"]},illustration:{control:"select",options:["none",...S],mapping:{none:void 0}},icon:{control:"inline-radio",options:["none","chat","inbox","search"],mapping:{none:void 0,chat:e.jsx(s,{}),inbox:e.jsx(I,{}),search:e.jsx(T,{})}},tone:{control:"inline-radio",options:v},title:{control:"text"},headingLevel:{control:"inline-radio",options:[2,3,4,5,6]},description:{control:"text"},action:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:x}}}},l={},a={parameters:{controls:{disable:!0},docs:{description:{story:"The recipe photo prints replace the icon. Show one Generate with AI action for editors and omit it for read-only access. If an earlier image set has no usable photos, keep View image set available for recovery."}}},render:()=>e.jsx(t,{illustration:"recipe-photos",title:"No photos yet",description:"Turn your recipe into a set of product photos.",action:e.jsxs(o,{intent:"proxy-ai",children:[e.jsx(f,{"aria-hidden":!0}),"Generate with AI"]})})},m={render:r=>e.jsxs("div",{className:"pf-empty-state-story-row",children:[e.jsx(t,{...r,icon:e.jsx(s,{}),action:x}),e.jsx(t,{...r,icon:e.jsx(s,{}),action:void 0}),e.jsx(t,{...r,icon:void 0,description:void 0,action:void 0})]})},u={render:r=>e.jsx("div",{className:"pf-empty-state-story-row",children:v.map(y=>j.createElement(t,{...r,key:y,icon:e.jsx(s,{}),tone:y,action:void 0}))})},n={args:{illustration:"analytics",title:"No nutrient measurements are available for this view.",description:void 0,action:void 0}},i={parameters:{controls:{disable:!0},docs:{description:{story:"When no target applies, offer a new spec and an independent copy. Omit the action slot for read-only recipes."}}},render:()=>e.jsx(t,{illustration:"specifications",tone:"info",title:"No target spec yet",description:"Set goals for ingredients, nutrition and other recipe requirements.",action:e.jsxs(e.Fragment,{children:[e.jsxs(o,{emphasis:"secondary",children:[e.jsx(N,{"aria-hidden":!0}),"Create new"]}),e.jsxs(o,{emphasis:"secondary",children:[e.jsx(k,{"aria-hidden":!0}),"Copy existing"]})]})})},c={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-empty-state-story-row",children:S.map(r=>e.jsx(t,{illustration:r,title:r},r))})},p={render:()=>e.jsx(t,{size:"compact",illustration:"search",title:"No matching recipes",description:"Try another name or clear the filters.",action:e.jsx(o,{emphasis:"secondary",children:"Clear filters"})})},d={render:()=>e.jsxs("div",{className:"pf-empty-state-story-row",children:[e.jsx(w,{name:"projects"}),e.jsx(g,{name:"messages",children:e.jsx(s,{"aria-hidden":!0})}),e.jsx(b,{children:e.jsx(g,{size:"compact",name:"messages",children:e.jsx(s,{"aria-hidden":!0})})})]})},h={parameters:{controls:{disable:!0}},render:()=>e.jsx(t,{illustration:"reports",title:"No feasibility reports yet",description:"Review this recipe’s ingredients and process with Proxy AI to spot gaps and plan what to test next.",action:e.jsxs(o,{intent:"proxy-ai",children:[e.jsx(f,{"aria-hidden":!0}),"Generate report"]})})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source},description:{story:"Place the primary action beside the message. Keep the artwork for viewers.",...a.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      <EmptyState {...args} icon={<MessageSquare />} action={newChatAction} />
      <EmptyState {...args} icon={<MessageSquare />} action={undefined} />
      <EmptyState {...args} icon={undefined} description={undefined} action={undefined} />
    </div>
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      {tones.map(tone => <EmptyState {...args} key={tone} icon={<MessageSquare />} tone={tone} action={undefined} />)}
    </div>
}`,...u.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
  render: () => <EmptyState size="compact" illustration="search" title="No matching recipes" description="Try another name or clear the filters." action={<Button emphasis="secondary">Clear filters</Button>} />
}`,...p.parameters?.docs?.source},description:{story:"Compact artwork fits dialogs, filtered results and narrow sidebars.",...p.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source},description:{story:"A shared host can preserve a legacy fallback until its parent opts in.",...d.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <EmptyState illustration="reports" title="No feasibility reports yet" description="Review this recipe’s ingredients and process with Proxy AI to spot gaps and plan what to test next." action={<Button intent="proxy-ai">
          <Sparkles aria-hidden />
          Generate report
        </Button>} />
}`,...h.parameters?.docs?.source}}};const Z=["Playground","RecipePhotos","Slots","Tones","NutritionalSummary","RecipeTargets","IllustrationGallery","Compact","SharedSlots","FeasibilityReports"];export{p as Compact,h as FeasibilityReports,c as IllustrationGallery,n as NutritionalSummary,l as Playground,a as RecipePhotos,i as RecipeTargets,d as SharedSlots,m as Slots,u as Tones,Z as __namedExportsOrder,Y as default};
