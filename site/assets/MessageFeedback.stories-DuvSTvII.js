import{r as v,j as r}from"./iframe-91xs5pTf.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BtK82meO.js";import{B}from"./button-DZR6tWz4.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-JSBJaNBr.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-pLqV15zK.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CHDmc52D.js";import"./dialog-CbajVmGd.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BAQYqhXM.js";import"./overlay-events-DJwyi6aR.js";import"./as-child-button-CM_N30Pg.js";import"./AlertDialogTrigger-CegzOk6O.js";import"./DialogTrigger-vExo9dFo.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./useRenderElement-DMF2Q5C4.js";import"./useOpenInteractionType-Dd2a4UvH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-puo15w67.js";import"./useOnMount-DaPlvlcM.js";import"./useAnimationFrame-C-ipZOnK.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CGTCMmKM.js";import"./index-COZn_8Aq.js";import"./index-BMJFfxKM.js";import"./reason-parts-DVCrse32.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DOAVR-JX.js";import"./with-selector-q06zRp3H.js";import"./useValueAsRef-vWV1JUUv.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Cp1Sw8kb.js";import"./useOpenChangeComplete-B6oVjlg2.js";import"./useTransitionStatus-BBgZOXbd.js";import"./useValueChanged-AOuWlG3a.js";import"./store-DpAoKZLm.js";import"./useButton-6k004Mdy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CUEUsB7D.js";import"./composite-DrRmP47D.js";import"./inertValue-BJDctQdm.js";import"./usePopupHandleStore--nzGg9Ij.js";import"./DialogRoot-DsYenLlT.js";import"./x-Cz3mEQCZ.js";import"./createLucideIcon-D4aq0Afk.js";import"./popover-C_fyzj_4.js";import"./overlay-anchored-q4KKbWwY.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-BRBHjsNr.js";import"./useRender-k9Ws8iiY.js";import"./TooltipProvider-BT-jS7iR.js";import"./safePolygon-VqSR2wcJ.js";import"./useFocus-DcWvuV7c.js";import"./FloatingPortalLite-CvKnilYI.js";import"./usePositioner-BcnjToqP.js";import"./DirectionContext-DQZY7wdQ.js";import"./PopoverPopup-BAJKdQRW.js";import"./useTriggerFocusGuards-CQar0GI4.js";import"./useTriggerSwitchTransition-Do16HzKJ.js";import"./useAnchoredPopupScrollLock-QQ8loZTN.js";import"./ToolbarRootContext-C-wGb8d9.js";import"./PreviewCardPopup-D7ZinMSV.js";import"./use-group-length-DcxiQFmi.js";import"./thumbs-up-B5LUzRdO.js";import"./ban-Co4_qUcc.js";import"./index-B8k91cqS.js";import"./Indicator-Cl9pDUaO.js";import"./Button-DQYF0Gbz.js";import"./loader-circle-BICq4pjn.js";import"./index-BQtWxsvZ.js";import"./helpers-BY-C_jRq.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C_yqaWu_.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C1K4MCdG.js";import"./scale-CPZMofAW.js";import"./flask-conical-BDha-B50.js";import"./square-pen-D5qMHnSq.js";import"./index-qqLjDaGi.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
