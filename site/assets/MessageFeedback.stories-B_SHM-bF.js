import{r as v,j as r}from"./iframe-BhKa0GNu.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BSegxPMv.js";import{B}from"./button-Bss3dwAf.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-D5hv2GAM.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-vK4moNAw.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-C_fbtuoT.js";import"./dialog-DDICp3sN.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-N_gU9lpk.js";import"./overlay-events-BrflWSSd.js";import"./as-child-button-BZQvHMl5.js";import"./AlertDialogTrigger-Cm_eqEAO.js";import"./DialogTrigger-ByM8Dtjl.js";import"./useIsoLayoutEffect-DvAeRvgl.js";import"./useRenderElement-5fdFf-l4.js";import"./useOpenInteractionType-C-5wci9n.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-B3EjDRAO.js";import"./useOnMount-D93ZSx1R.js";import"./useAnimationFrame-DV8Kk6ex.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CvHCnpj9.js";import"./index-C_3Wkv_i.js";import"./index-CcSskDXK.js";import"./reason-parts-Bz69Grpi.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-C9FsSXtY.js";import"./with-selector-D76mLH9U.js";import"./useValueAsRef-bi8NAT9g.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DVe5wp24.js";import"./useOpenChangeComplete-kuUdN9_i.js";import"./useTransitionStatus-CCL0Hog4.js";import"./useValueChanged-B-hL8IzN.js";import"./store-bwDXshci.js";import"./useButton-DZ6D0Hct.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B7Zp4TeC.js";import"./composite-DrRmP47D.js";import"./inertValue-yPW4rS82.js";import"./usePopupHandleStore-CMLcGYGM.js";import"./DialogRoot-wjWu0Sfw.js";import"./x-Cw9JGsau.js";import"./createLucideIcon-BwX9JT-m.js";import"./popover-DbqafuKP.js";import"./overlay-anchored-qXnlpAbX.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-DyRs1ZqT.js";import"./useRender-Chyj5-Zg.js";import"./TooltipProvider-D0wq_3jc.js";import"./safePolygon-CI3AlAMh.js";import"./useFocus-BzZKnyfm.js";import"./FloatingPortalLite-DYJBHt_4.js";import"./usePositioner-B8huDF1S.js";import"./DirectionContext-C78ilktf.js";import"./PopoverPopup-Db_cX5ib.js";import"./useTriggerFocusGuards-I49Xb1d5.js";import"./useTriggerSwitchTransition-DPVWoFH5.js";import"./useAnchoredPopupScrollLock-Csf58eBv.js";import"./ToolbarRootContext-CeNmQ-Iq.js";import"./PreviewCardPopup-D_xPwHWe.js";import"./use-group-length-DlMqwaOj.js";import"./thumbs-up-D6IqubW_.js";import"./ban-BW6R_pA-.js";import"./index-B8k91cqS.js";import"./Indicator-ttyUKMEP.js";import"./Button-Dz92-CQ8.js";import"./loader-circle-qoaSIgfG.js";import"./index-BQtWxsvZ.js";import"./helpers-BUfoLJfu.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CtUFF23R.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DLQ3emIP.js";import"./scale-DQH8ShJw.js";import"./flask-conical-BitMATP6.js";import"./square-pen-CILSqn5l.js";import"./index-n-VV2Ayk.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const mt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,mt as __namedExportsOrder,pt as default};
