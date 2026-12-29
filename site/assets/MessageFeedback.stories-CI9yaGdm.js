import{r as v,j as r}from"./iframe-CNVk05ev.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-XkBQnigh.js";import{B}from"./button-BtHiq6VA.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-Cwk9A47i.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-Bjg2Z0-i.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CCWewks5.js";import"./dialog-fdMLnKrC.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-gP4N19Z3.js";import"./overlay-events-Cu6kMwSt.js";import"./as-child-button-D-7guWCH.js";import"./AlertDialogTrigger-C9vv7CSu.js";import"./DialogTrigger-BDb1uUU-.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./useRenderElement-C3oiV3Lt.js";import"./useOpenInteractionType-XFdzyOwu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BcjLjXEA.js";import"./useOnMount-08PxQn4d.js";import"./useAnimationFrame-DYt4eGUt.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-JaBLiq9S.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./reason-parts-DCvkCt1e.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CFjLpPjq.js";import"./with-selector-DUF-7SYK.js";import"./useValueAsRef-DCQrAozy.js";import"./FloatingRootStore-DvfUgXI-.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./useTransitionStatus-B-Br6Ix3.js";import"./useValueChanged-vg2kxIjn.js";import"./store-DcJn2wu0.js";import"./useButton-RLglVp_8.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BdZS57dr.js";import"./composite-DrRmP47D.js";import"./inertValue-BDqJrDqD.js";import"./usePopupHandleStore-BXMap63F.js";import"./DialogRoot-BaBIJSA0.js";import"./x-B6MDocRq.js";import"./createLucideIcon-CymEKIZ2.js";import"./popover-2hrRBZvy.js";import"./overlay-anchored-CPhJNKfa.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-CHJdZgBp.js";import"./useRender-xI2v_R8i.js";import"./TooltipProvider-D88fnPqN.js";import"./safePolygon-C1UqxPfU.js";import"./useFocus-DiHNwWBW.js";import"./FloatingPortalLite-DQ7YOJqW.js";import"./usePositioner-BowM8dF1.js";import"./DirectionContext-Chvrk3Jq.js";import"./PopoverPopup-BQUBGMKT.js";import"./useTriggerFocusGuards-CK24rg0L.js";import"./useTriggerSwitchTransition-BexG1reV.js";import"./useAnchoredPopupScrollLock-BQsNgZjX.js";import"./ToolbarRootContext-C5eQSEuV.js";import"./PreviewCardPopup-D_b4FSr_.js";import"./use-group-length-DMnAGYAT.js";import"./thumbs-up-h2IehQRH.js";import"./ban-LnE0mRGy.js";import"./index-B8k91cqS.js";import"./Indicator-BQQrGc4-.js";import"./Button-CPlIArzV.js";import"./loader-circle-BFAtghjj.js";import"./index-BQtWxsvZ.js";import"./helpers-BArHkRgP.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-ClCUUhEB.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DsfCBzFm.js";import"./scale-ClShOkve.js";import"./flask-conical-T-m0_5E4.js";import"./square-pen-BtiTZbcQ.js";import"./index-a_EX0ea4.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
