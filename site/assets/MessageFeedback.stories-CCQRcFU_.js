import{r as v,j as r}from"./iframe-3L7_7LHR.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BhlIEoE0.js";import{B}from"./button-BAVbvMcJ.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-6k3-m25R.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-D7XIE8yq.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-E561_C6k.js";import"./dialog-rwqtQG3M.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-wAn6gpsD.js";import"./overlay-events-BstHzKGe.js";import"./as-child-button-qO3U-90n.js";import"./AlertDialogTrigger-DV-SVX2M.js";import"./DialogTrigger-BYXRM0dr.js";import"./useIsoLayoutEffect-Dj5i0e14.js";import"./useRenderElement-1Ny6Hd-v.js";import"./useOpenInteractionType-iJk4jckL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-f6eFu8_n.js";import"./useOnMount-y89t_ybK.js";import"./useAnimationFrame-WAH6I_IQ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Br5CSTVY.js";import"./index-COHnr3A7.js";import"./index-Iq1q-XVZ.js";import"./reason-parts-D2VQPsGt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-yGlQgNrO.js";import"./with-selector-BYz0uhQ3.js";import"./useValueAsRef-ClI5Jyq8.js";import"./FloatingRootStore-CzHIYt_p.js";import"./useOpenChangeComplete-B4KQrfmH.js";import"./useTransitionStatus-BLBj3FMS.js";import"./useValueChanged-t8MA0xVe.js";import"./store-D6aVZDpV.js";import"./useButton-BYFWDpSg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CihZpSfI.js";import"./composite-DrRmP47D.js";import"./inertValue-Cw-4psnB.js";import"./usePopupHandleStore-b1wJatGi.js";import"./DialogRoot-zWxX0Y4w.js";import"./x-yh6IsHGE.js";import"./createLucideIcon-CPNlauE0.js";import"./popover-BrB2VuDz.js";import"./overlay-anchored-Isu_l5Pa.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-B16I6h2q.js";import"./useRender-BVWh1EBI.js";import"./TooltipProvider-BoV9AYA5.js";import"./safePolygon-mMIagJY0.js";import"./useFocus-C_D6XZtJ.js";import"./FloatingPortalLite-w8f24ki7.js";import"./usePositioner-C6tSFcFh.js";import"./DirectionContext-Co71_NbG.js";import"./PopoverPopup-C8rob1Ey.js";import"./useTriggerFocusGuards-D6b_PmyJ.js";import"./useTriggerSwitchTransition-Cfa_oIa0.js";import"./useAnchoredPopupScrollLock-BMbTJaFO.js";import"./ToolbarRootContext-BGfDhCuK.js";import"./PreviewCardPopup-1Xfj2Sl0.js";import"./use-group-length-BshQDwMY.js";import"./thumbs-up-Bxd82OM-.js";import"./ban-Db5pH4i2.js";import"./index-B8k91cqS.js";import"./Indicator-DcbEPD9n.js";import"./Button-BdJjgXau.js";import"./loader-circle-BnlduKG-.js";import"./index-BQtWxsvZ.js";import"./helpers-CsLmeXTb.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BR7OuVaQ.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DL2-toHj.js";import"./scale-Da84YvgG.js";import"./flask-conical-DhO9Vz_z.js";import"./square-pen-DtlhNNWb.js";import"./index-BNN4M3Xt.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
