import{r as v,j as r}from"./iframe-DzJC_pz5.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-Cr3AzpS8.js";import{B}from"./button-SXdMF_4b.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-C89DISBs.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-AKYez5Mc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-b57Ix_rn.js";import"./dialog-CLiLxTxj.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-sF6h7Wfq.js";import"./overlay-events-CqE5VsKh.js";import"./as-child-button-DkameqMW.js";import"./AlertDialogTrigger-D_CCfohR.js";import"./DialogTrigger-C-PW8Fip.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./useRenderElement-DI-VUEeH.js";import"./useOpenInteractionType-CbrZB51i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-jQ2bNSMx.js";import"./useOnMount-BSItqQ9r.js";import"./useAnimationFrame-BX10vh-K.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BQtQpz1U.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./reason-parts-B8AgFhvu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BUmLZqAk.js";import"./with-selector-CX3UGRYx.js";import"./useValueAsRef-cxVSMg3j.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-n0L0dsXl.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./useValueChanged-CBcNcRqB.js";import"./store-Bs9Xlo-v.js";import"./useButton-HFbwFBBg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-gQu3TFJH.js";import"./composite-DrRmP47D.js";import"./inertValue-e_XlmhIm.js";import"./usePopupHandleStore-J8YKADGY.js";import"./DialogRoot-C3FoForl.js";import"./x-DMKDY2Qd.js";import"./createLucideIcon-BpZ0CQ0g.js";import"./popover-DoKF4tgf.js";import"./overlay-anchored-ZJQnzIUs.js";import"./numeric-defaults-DiayYBSE.js";import"./slot-DDZrYnvb.js";import"./useRender-Dz1yABgN.js";import"./TooltipProvider-nycc2gke.js";import"./safePolygon-CqChea4Q.js";import"./useFocus-Cxo9_t6u.js";import"./FloatingPortalLite-xZ1ua9D2.js";import"./usePositioner-CD5km3Ji.js";import"./DirectionContext-DbxmK-7G.js";import"./PopoverPopup-C2Pcj2PW.js";import"./useTriggerFocusGuards-C5T1QZ4F.js";import"./useTriggerSwitchTransition-DfGaiZZH.js";import"./useAnchoredPopupScrollLock-C9Nv9TEl.js";import"./ToolbarRootContext-BN5ohzPl.js";import"./PreviewCardPopup-CPQAhTtq.js";import"./use-group-length-D826URfB.js";import"./thumbs-up-B1Sk_s45.js";import"./ban-CsYMWZkT.js";import"./index-B8k91cqS.js";import"./Indicator-EsYnUE34.js";import"./Button-CvTGm8Oy.js";import"./loader-circle-C-XQISZq.js";import"./index-BQtWxsvZ.js";import"./helpers-BI1VTZ54.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-D15mkPmk.js";import"./schemas-CZ5Z7o0w.js";import"./scale-C-lAMzts.js";import"./flask-conical-m51ARZWo.js";import"./square-pen-CsGZyofW.js";import"./index-CtgZryIr.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const ct={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const pt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,pt as __namedExportsOrder,ct as default};
