import{r as v,j as r}from"./iframe-fGB-zvpx.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-Dt0lKFcu.js";import{B}from"./button-B1NIBtJS.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DUrcEhLd.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CAZPFy_q.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DtNCfzXx.js";import"./dialog-BT0d4zZW.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-jm-xMASO.js";import"./overlay-events-CfEv_0a6.js";import"./as-child-button-CHiwiQke.js";import"./AlertDialogTrigger-Bfh-r_Yv.js";import"./DialogTrigger-DUMpFdFq.js";import"./useIsoLayoutEffect-7FqOw3na.js";import"./useRenderElement-CdGnls0R.js";import"./useOpenInteractionType-Dz3azjmE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DiKvOeoz.js";import"./useOnMount-DOGDA9mL.js";import"./useAnimationFrame-qfMpzzIi.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BHgUDUxV.js";import"./index-b50tLOK9.js";import"./index-ISsngAd-.js";import"./reason-parts-CmOINPiW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BAi_nTiy.js";import"./with-selector-Cxyy9U-a.js";import"./useValueAsRef-CcVC5gYQ.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-ByuUm0qB.js";import"./useOpenChangeComplete-DRcXiP2t.js";import"./useTransitionStatus-D2HGVIf0.js";import"./useValueChanged-BkQpcsRk.js";import"./store-DyQPcUcX.js";import"./useButton-BvMrkGKj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DO3Ko0t0.js";import"./composite-DrRmP47D.js";import"./inertValue-cFTePzoF.js";import"./usePopupHandleStore-5tlFx43W.js";import"./DialogRoot-C1CGPCbU.js";import"./x-DYtz6Ltq.js";import"./createLucideIcon-Dw-3MeJl.js";import"./popover-4w86Qqpo.js";import"./overlay-anchored-DhzWt9uS.js";import"./numeric-defaults-C8oNDY07.js";import"./slot-CHJTvB54.js";import"./useRender-BnkXIJki.js";import"./TooltipProvider-Bno8PfHx.js";import"./safePolygon-DjsTR0Er.js";import"./useFocus-Bkq_s6j5.js";import"./FloatingPortalLite-teBaMVlI.js";import"./usePositioner-D0---_eA.js";import"./DirectionContext-AQHfue0C.js";import"./PopoverPopup-Dfgniih9.js";import"./useTriggerFocusGuards-ldflM93s.js";import"./useTriggerSwitchTransition-Cok1XpS2.js";import"./useAnchoredPopupScrollLock-VY8vASk1.js";import"./ToolbarRootContext-ZWHe_QFf.js";import"./PreviewCardPopup-BqMKVkuQ.js";import"./use-group-length-C8UvTkxS.js";import"./thumbs-up-yIBQaaGP.js";import"./ban-RExvgl-_.js";import"./index-B8k91cqS.js";import"./Indicator-CoeiQ8Vy.js";import"./Button-CXhSmY8P.js";import"./loader-circle-DVpeth2h.js";import"./index-BQtWxsvZ.js";import"./helpers-Ht43TSBv.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-B7O7EJlB.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DQ1Xx05u.js";import"./scale-BYo4bJLI.js";import"./flask-conical-DI3fsYsc.js";import"./square-pen-BrQ7V1j6.js";import"./index-STkZn-_-.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
