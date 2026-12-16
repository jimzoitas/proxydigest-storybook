import{r as v,j as r}from"./iframe-mtHtdsXJ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-cFpiTSJN.js";import{B}from"./button-Dhj9Q0P5.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DNFX24-O.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DOg4eJk_.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-khYFVy2W.js";import"./dialog-B10c0wAG.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DKqtaDKW.js";import"./overlay-events-BEEhIRml.js";import"./as-child-button-CKFJmVMV.js";import"./AlertDialogTrigger-5QVWcPrx.js";import"./DialogTrigger-B9d4cRSI.js";import"./useIsoLayoutEffect-YOPPLn9D.js";import"./useRenderElement-CNACO8ma.js";import"./useOpenInteractionType-DKpwBdLH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-CL5bejsV.js";import"./useOnMount-D3QEy1OR.js";import"./useAnimationFrame-B2byNj0p.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Cix9Tpzl.js";import"./index-B8_-sI8r.js";import"./index-BsFdiCrY.js";import"./reason-parts-BfwX6fKt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DBQiYVwq.js";import"./with-selector-BNN59UGf.js";import"./useValueAsRef-zMMU7e3a.js";import"./FloatingRootStore-CHjlzIL0.js";import"./useOpenChangeComplete-C5r8E8XR.js";import"./useTransitionStatus-qXnLxg8m.js";import"./useValueChanged-BUCZfVAV.js";import"./store-D1DelQVc.js";import"./useButton-BMxMO9DA.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DFsSg9c9.js";import"./composite-DrRmP47D.js";import"./inertValue-BwiYVyb-.js";import"./usePopupHandleStore-Douzqjkk.js";import"./DialogRoot-Ik3R-qmk.js";import"./x-CC60MsKW.js";import"./createLucideIcon-n-x7EfcM.js";import"./popover-B-JwtHzN.js";import"./overlay-anchored-DUNX1rP3.js";import"./numeric-defaults-Vreoz46H.js";import"./slot-DxVSX4H1.js";import"./useRender-CZhf_Pj2.js";import"./TooltipProvider-BYGhDwWG.js";import"./safePolygon-Dy8DuzC2.js";import"./useFocus-CPCLfQL7.js";import"./FloatingPortalLite-CpuN0H3q.js";import"./usePositioner-C7LP9EJZ.js";import"./DirectionContext-C369W_R3.js";import"./PopoverPopup-BdxT9SwK.js";import"./useTriggerFocusGuards-CZypFj49.js";import"./useTriggerSwitchTransition-DMjktNG-.js";import"./useAnchoredPopupScrollLock-Bfi8yvfR.js";import"./ToolbarRootContext-CGuRDf3D.js";import"./PreviewCardPopup-CwvhcLsm.js";import"./use-group-length-B9zd2cd9.js";import"./thumbs-up-DB5suEbV.js";import"./ban--WGqeIRw.js";import"./index-B8k91cqS.js";import"./Indicator-CMLS4SFG.js";import"./Button-Bjr-f4df.js";import"./loader-circle-35RKKsrC.js";import"./index-BQtWxsvZ.js";import"./helpers-BFKwA9dR.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DdrQlsiZ.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CPy38e6h.js";import"./scale-CwP4kdSp.js";import"./flask-conical-CwS27x-r.js";import"./square-pen-CCg8SEtj.js";import"./index-BKXukmy1.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
