import{j as e,r as C}from"./iframe-jAnSH5Tf.js";import{E as t}from"./empty-state-CKacHgu9.js";import{E as N,a as b,I as B}from"./empty-state-illustration-h1kUfFzb.js";import{c as I}from"./createLucideIcon-CJq1-JxC.js";import{I as R}from"./inbox-DPSJf0_C.js";import{M as a}from"./message-square-4tnvTDOA.js";import{B as o}from"./button-CMR99f-2.js";import{S as j}from"./sparkles-BwXV7gSR.js";import{C as T}from"./circle-plus-DIretakU.js";import{C as A}from"./copy-e45F-V1C.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./loader-circle-6XmhMPw4.js";import"./sparkle-KVzYPhxT.js";import"./plus-CMsc90Db.js";import"./indicator-CgfSfDIM.js";import"./Button-KLXCKG0O.js";import"./useButton-Dtjz8CUJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./useRenderElement-C_ZqbgEi.js";import"./formatErrorMessage-ChoxhDD1.js";const P=[["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3",key:"ms7g94"}],["path",{d:"m9 18-1.5-1.5",key:"1j6qii"}],["circle",{cx:"5",cy:"14",r:"3",key:"ufru5t"}]],L=I("file-search",P),w=["recipe-photos","projects","recipes","ideas","documents","people","search","messages","ingredients","products","analytics","reports","instructions","tasks","activity","collection","equipment","process","specifications","access-denied","page-not-found","server-error","workspace-unavailable"],k=e.jsx(o,{emphasis:"secondary",children:"New chat"}),E=["neutral","positive","caution","info","accent"],ae={title:"Design System Package/EmptyState",component:t,parameters:{controls:{include:["icon","illustration","size","surface","tone","title","headingLevel","layout","statusCode","description","action"]}},args:{icon:"chat",title:"No messages yet",description:"Start a conversation to see messages here.",action:"button"},argTypes:{surface:{control:"inline-radio",options:["transparent","secondary"]},size:{control:"inline-radio",options:["default","compact"]},illustration:{control:"select",options:["none",...w],mapping:{none:void 0}},icon:{control:"inline-radio",options:["none","chat","inbox","search"],mapping:{none:void 0,chat:e.jsx(a,{}),inbox:e.jsx(R,{}),search:e.jsx(L,{})}},tone:{control:"inline-radio",options:E},title:{control:"text"},headingLevel:{control:"inline-radio",options:[1,2,3,4,5,6]},layout:{control:"select",options:["section","page","viewport"],mapping:{section:void 0}},statusCode:{control:"number"},description:{control:"text"},action:{control:"inline-radio",options:["none","button"],mapping:{none:void 0,button:k}}}},g={},s={parameters:{controls:{disable:!0},docs:{description:{story:"The recipe photo prints replace the icon. Show one Generate with AI action for editors and omit it for read-only access. If an earlier image set has no usable photos, keep View image set available for recovery."}}},render:()=>e.jsx(t,{illustration:"recipe-photos",title:"No photos yet",description:"Turn your recipe into a set of product photos.",action:e.jsxs(o,{intent:"proxy-ai",children:[e.jsx(j,{"aria-hidden":!0}),"Generate with AI"]})})},f={render:r=>e.jsxs("div",{className:"pf-empty-state-story-row",children:[e.jsx(t,{...r,icon:e.jsx(a,{}),action:k}),e.jsx(t,{...r,icon:e.jsx(a,{}),action:void 0}),e.jsx(t,{...r,icon:void 0,description:void 0,action:void 0})]})},S={render:r=>e.jsx("div",{className:"pf-empty-state-story-row",children:E.map(x=>C.createElement(t,{...r,key:x,icon:e.jsx(a,{}),tone:x,action:void 0}))})},n={args:{illustration:"analytics",title:"No nutrient measurements are available for this view.",description:void 0,action:void 0}},i={parameters:{controls:{disable:!0},docs:{description:{story:"When no target applies, offer a new spec and an independent copy. Omit the action slot for read-only recipes."}}},render:()=>e.jsx(t,{illustration:"specifications",tone:"info",title:"No target spec yet",description:"Set goals for ingredients, nutrition and other recipe requirements.",action:e.jsxs(e.Fragment,{children:[e.jsxs(o,{emphasis:"secondary",children:[e.jsx(T,{"aria-hidden":!0}),"Create new"]}),e.jsxs(o,{emphasis:"secondary",children:[e.jsx(A,{"aria-hidden":!0}),"Copy existing"]})]})})},c={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-empty-state-story-row",children:w.map(r=>e.jsx(t,{illustration:r,title:r},r))})},p={parameters:{controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-empty-state-story-row",children:w.map(r=>e.jsx(t,{illustration:r,size:"compact",surface:"secondary",title:r},r))})},l={render:()=>e.jsx(t,{size:"compact",illustration:"search",title:"No matching recipes",description:"Try another name or clear the filters.",action:e.jsx(o,{emphasis:"secondary",children:"Clear filters"})})},d={render:()=>e.jsxs("div",{className:"pf-empty-state-story-row",children:[e.jsx(N,{name:"projects"}),e.jsx(b,{name:"messages",children:e.jsx(a,{"aria-hidden":!0})}),e.jsx(B,{children:e.jsx(b,{size:"compact",name:"messages",children:e.jsx(a,{"aria-hidden":!0})})})]})},v={parameters:{controls:{disable:!0}},render:()=>e.jsx(t,{illustration:"reports",title:"No feasibility reports yet",description:"Review this recipe’s ingredients and process with Proxy AI to spot gaps and plan what to test next.",action:e.jsxs(o,{intent:"proxy-ai",children:[e.jsx(j,{"aria-hidden":!0}),"Generate report"]})})},m={parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>e.jsx("div",{className:"pf-empty-state-story-page",children:e.jsx(t,{layout:"page",statusCode:403,illustration:"access-denied",title:"Access denied",description:"You don’t have permission to view this page. Ask your workspace admin for access.",action:e.jsx(o,{focusRing:!0,wrapLabel:!0,children:"Back to home"})})})},u={parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>e.jsx(t,{role:"main",layout:"viewport",statusCode:404,illustration:"page-not-found",title:"Page not found",description:"This page may have moved or been deleted. Check the link or return home.",action:e.jsx(o,{focusRing:!0,wrapLabel:!0,children:"Back to home"})})},y={parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>e.jsx(t,{role:"alert",layout:"viewport",statusCode:500,illustration:"server-error",title:"Something went wrong",description:"We couldn’t load this page. Try reloading it or return home.",action:e.jsxs(e.Fragment,{children:[e.jsx(o,{focusRing:!0,wrapLabel:!0,children:"Reload page"}),e.jsx(o,{emphasis:"secondary",focusRing:!0,wrapLabel:!0,children:"Back to home"})]})})},h={parameters:{layout:"fullscreen",controls:{disable:!0}},render:()=>e.jsx(t,{layout:"viewport",role:"alert",illustration:"workspace-unavailable",title:"Couldn’t open the workspace",description:"Check your connection and try again.",action:e.jsx(o,{focusRing:!0,wrapLabel:!0,children:"Retry"})})};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:"{}",...g.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Place the primary action beside the message. Keep the artwork for viewers.",...s.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      <EmptyState {...args} icon={<MessageSquare />} action={newChatAction} />
      <EmptyState {...args} icon={<MessageSquare />} action={undefined} />
      <EmptyState {...args} icon={undefined} description={undefined} action={undefined} />
    </div>
}`,...f.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-empty-state-story-row">
      {tones.map(tone => <EmptyState {...args} key={tone} icon={<MessageSquare />} tone={tone} action={undefined} />)}
    </div>
}`,...S.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source},description:{story:"The same scenes use a quiet neutral palette in adjacent panels.",...p.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <EmptyState size="compact" illustration="search" title="No matching recipes" description="Try another name or clear the filters." action={<Button emphasis="secondary">Clear filters</Button>} />
}`,...l.parameters?.docs?.source},description:{story:"Compact artwork fits dialogs, filtered results and narrow sidebars.",...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source},description:{story:"A shared host can preserve a legacy fallback until its parent opts in.",...d.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <EmptyState illustration="reports" title="No feasibility reports yet" description="Review this recipe’s ingredients and process with Proxy AI to spot gaps and plan what to test next." action={<Button intent="proxy-ai">
          <Sparkles aria-hidden />
          Generate report
        </Button>} />
}`,...v.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "fullscreen",
    controls: {
      disable: true
    }
  },
  render: () => <div className="pf-empty-state-story-page">
      <EmptyState layout="page" statusCode={403} illustration="access-denied" title="Access denied" description="You don’t have permission to view this page. Ask your workspace admin for access." action={<Button focusRing wrapLabel>
            Back to home
          </Button>} />
    </div>
}`,...m.parameters?.docs?.source},description:{story:"The content region still has its surrounding navigation.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "fullscreen",
    controls: {
      disable: true
    }
  },
  render: () => <EmptyState role="main" layout="viewport" statusCode={404} illustration="page-not-found" title="Page not found" description="This page may have moved or been deleted. Check the link or return home." action={<Button focusRing wrapLabel>
          Back to home
        </Button>} />
}`,...u.parameters?.docs?.source},description:{story:"A missing route takes the place of the application shell.",...u.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "fullscreen",
    controls: {
      disable: true
    }
  },
  render: () => <EmptyState role="alert" layout="viewport" statusCode={500} illustration="server-error" title="Something went wrong" description="We couldn’t load this page. Try reloading it or return home." action={<>
          <Button focusRing wrapLabel>
            Reload page
          </Button>
          <Button emphasis="secondary" focusRing wrapLabel>
            Back to home
          </Button>
        </>} />
}`,...y.parameters?.docs?.source},description:{story:"Retry the current page first. Keep a second way out if the failure persists.",...y.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    layout: "fullscreen",
    controls: {
      disable: true
    }
  },
  render: () => <EmptyState layout="viewport" role="alert" illustration="workspace-unavailable" title="Couldn’t open the workspace" description="Check your connection and try again." action={<Button focusRing wrapLabel>
          Retry
        </Button>} />
}`,...h.parameters?.docs?.source},description:{story:"Startup can fail before the application has a router or a known status.",...h.parameters?.docs?.description}}};const se=["Playground","RecipePhotos","Slots","Tones","NutritionalSummary","RecipeTargets","IllustrationGallery","CompactGallery","Compact","SharedSlots","FeasibilityReports","AccessDenied","PageNotFound","ServerError","WorkspaceUnavailable"];export{m as AccessDenied,l as Compact,p as CompactGallery,v as FeasibilityReports,c as IllustrationGallery,n as NutritionalSummary,u as PageNotFound,g as Playground,s as RecipePhotos,i as RecipeTargets,y as ServerError,d as SharedSlots,f as Slots,S as Tones,h as WorkspaceUnavailable,se as __namedExportsOrder,ae as default};
