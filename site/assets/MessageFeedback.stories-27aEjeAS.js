import{r as v,j as r}from"./iframe-D8FNQgxf.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CSmGY4XV.js";import{B}from"./button-Do2un5RK.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-CCcx-MuK.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CwtM4I0m.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-PPKxitrU.js";import"./dialog-DoL8RR6R.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CXRkBzw1.js";import"./overlay-events-D378ggrC.js";import"./as-child-button-CRrBQKxX.js";import"./AlertDialogTrigger-DSCAqpHI.js";import"./DialogTrigger-BM_Ytv3K.js";import"./useIsoLayoutEffect-D1RB0dzU.js";import"./useRenderElement-BO4PJQui.js";import"./useOpenInteractionType-CbSndmAW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CosnqtH5.js";import"./useOnMount-CJNdQ3_g.js";import"./useAnimationFrame-E7kvnAU4.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DvAR2Iu1.js";import"./index-CJH8hT2g.js";import"./index-Pi21pPNA.js";import"./reason-parts-CVoeFi1e.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-ClJkr2Fz.js";import"./with-selector-B2FOxClz.js";import"./useValueAsRef-Ba0i8lPe.js";import"./FloatingRootStore-DscUMh4G.js";import"./useOpenChangeComplete-G4mCNxQT.js";import"./useTransitionStatus-Dk4sKdCE.js";import"./useValueChanged-Sr4wmEQV.js";import"./store-CMZ042Xx.js";import"./useButton-C2XSa-da.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-8-y_KJNT.js";import"./composite-DrRmP47D.js";import"./inertValue-pZGyyqyA.js";import"./usePopupHandleStore-BMlT8C6J.js";import"./DialogRoot-BAx_Gi1b.js";import"./x-BA6DPkGP.js";import"./createLucideIcon-CGR1Q9zB.js";import"./popover-DKUTAFQW.js";import"./overlay-anchored-czMaAPe6.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-D1PW86bV.js";import"./useRender-m0vEKkkW.js";import"./TooltipProvider-BXz3v6JZ.js";import"./safePolygon-C51KduxO.js";import"./useFocus-BHfZJB_Q.js";import"./FloatingPortalLite-z2Bnv2Yp.js";import"./usePositioner-ZqYVIsRV.js";import"./DirectionContext-CQsR29Ip.js";import"./PopoverPopup-B_Un6Mqe.js";import"./useTriggerFocusGuards-CgbmiY9v.js";import"./useTriggerSwitchTransition-DZJaOhB6.js";import"./useAnchoredPopupScrollLock-BaJ6l-z1.js";import"./ToolbarRootContext-BSxkwgb5.js";import"./PreviewCardPopup-CgiQYZNP.js";import"./use-group-length-Duc1X_RK.js";import"./thumbs-up-D20vULLA.js";import"./ban-M8ey0Pov.js";import"./index-B8k91cqS.js";import"./Indicator-BlFwV9fb.js";import"./Button-CmEbQeKU.js";import"./loader-circle-pQEcPhxN.js";import"./index-BQtWxsvZ.js";import"./helpers-DqObldBv.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-k8_afbta.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CXb3ixBa.js";import"./scale-DsObzqKw.js";import"./flask-conical-BtL1-bo0.js";import"./square-pen-Dr3HpyOh.js";import"./index-DrLv8CKF.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
