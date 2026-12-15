import{r as v,j as r}from"./iframe-CABWBNJJ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CrIRAi3m.js";import{B}from"./button-BT0Sf77v.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-CawE1PCa.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-Dfbmr56I.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-Cx6U8kge.js";import"./dialog-T7TmcghX.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DBZwvO30.js";import"./overlay-events-BA1i3sO6.js";import"./as-child-button-BNuOYrUJ.js";import"./AlertDialogTrigger-CuCtJT2c.js";import"./DialogTrigger--HHT_XUm.js";import"./useIsoLayoutEffect-dXb7s1qA.js";import"./useRenderElement-B4OUdIAd.js";import"./useOpenInteractionType-Dli4jmBN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-ConwCPK_.js";import"./useOnMount-BKDzpr95.js";import"./useAnimationFrame-D3a1iALx.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-ayxdL-Ve.js";import"./index-KTtcrzNB.js";import"./index-BnU8ud0Z.js";import"./reason-parts-2RxhZprM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-TMGfJJei.js";import"./with-selector-C5gg8U4X.js";import"./useValueAsRef-Cu0fAGb3.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CCFuTK-2.js";import"./useOpenChangeComplete-Bnkl3SnV.js";import"./useTransitionStatus-ptGkVPVl.js";import"./useValueChanged-cvcAyhTZ.js";import"./store-B37ooUgI.js";import"./useButton-Cb1o8_Us.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CL3npbao.js";import"./composite-DrRmP47D.js";import"./inertValue-BMJ9cE67.js";import"./usePopupHandleStore-BDBRqwV5.js";import"./DialogRoot-Bu44S9Qc.js";import"./x-nUUN07Bz.js";import"./createLucideIcon-nHkx2WRH.js";import"./popover-6GBzAmyG.js";import"./overlay-anchored-EosJ39G6.js";import"./numeric-defaults-BeRM348_.js";import"./slot-B2ruP9xr.js";import"./useRender-DJrrL-5Q.js";import"./TooltipProvider-azsvAueC.js";import"./safePolygon-Bql6VONy.js";import"./useFocus-DezC0KW5.js";import"./FloatingPortalLite-C4OzAQoG.js";import"./usePositioner-DbmJSybA.js";import"./DirectionContext-BGE9Fqoj.js";import"./PopoverPopup-Ca_bpIpy.js";import"./useTriggerFocusGuards-Bsup6K4y.js";import"./useTriggerSwitchTransition-J7ddkVaA.js";import"./useAnchoredPopupScrollLock-Nl86_n2g.js";import"./ToolbarRootContext-BCePEJgz.js";import"./PreviewCardPopup-DTdCbkwW.js";import"./use-group-length-B94Y-UJ8.js";import"./thumbs-up-B6Nah5n6.js";import"./ban-DzR7qg5z.js";import"./index-B8k91cqS.js";import"./Indicator-odCtiW4a.js";import"./Button-CypmfD5F.js";import"./loader-circle-BuUaE-Oh.js";import"./index-BQtWxsvZ.js";import"./helpers-BhW0ClXJ.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CvyhspTb.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CQ5Nntrf.js";import"./scale-B4BsOgo8.js";import"./flask-conical-DZNYUTHH.js";import"./square-pen-B4HUN_KC.js";import"./index-BoQClq3p.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Positive feedback"
    }));
    await userEvent.click(within(document.body).getByRole("button", {
      name: getFeedbackOptions(args.scope, "positive")[0].label
    }));
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await userEvent.click(c.getByRole("button", {
      name: "Clear local feedback"
    }));
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeEnabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Positive feedback"
    });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "negative"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    pending: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await expect(c.getByRole("button", {
      name: "Negative feedback"
    })).toBeDisabled();
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    scope: WebSocketScopeSchema.enum.regulatory_agent
  }
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  }
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const dt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,dt as __namedExportsOrder,mt as default};
