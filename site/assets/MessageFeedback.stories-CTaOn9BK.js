import{r as v,j as r}from"./iframe-Dxr7CVIE.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-D5-5MbRQ.js";import{B}from"./button-BmM8jIqQ.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-Bol1yF43.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CNOdQfhG.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BtlrQsjZ.js";import"./dialog-CGID9vXR.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BDikGoGB.js";import"./overlay-events-CwWKakUl.js";import"./as-child-button-Bt70nhNj.js";import"./AlertDialogTrigger-BLz4xPJK.js";import"./DialogTrigger-DAX-kfJz.js";import"./useIsoLayoutEffect-CUi-MD0V.js";import"./useRenderElement-DvoHItal.js";import"./useOpenInteractionType-CB5VPUx-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-C7URB-Lg.js";import"./useOnMount-jO5yLTcY.js";import"./useAnimationFrame-BVHBBlDP.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Cx8VfdJV.js";import"./index-BOLwkZTI.js";import"./index-CJ9iHKvi.js";import"./reason-parts-BFoQs12W.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BLlTy3cE.js";import"./with-selector-DjFx6Pp6.js";import"./useValueAsRef-ogD5FjGB.js";import"./FloatingRootStore-Zf4nKGeW.js";import"./useOpenChangeComplete-BozKz8Hs.js";import"./useTransitionStatus-3ZiMSfgv.js";import"./useValueChanged-CY08bFCS.js";import"./store-CaqJTLtn.js";import"./useButton-L8v5M9ol.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DYi_bsYB.js";import"./composite-DrRmP47D.js";import"./inertValue-B1XldobL.js";import"./usePopupHandleStore-B6sxngwG.js";import"./DialogRoot-DjZcAIqh.js";import"./x-B_zFRhBK.js";import"./createLucideIcon-Cwx1vhk1.js";import"./popover-C6G6wEpY.js";import"./overlay-anchored-B_Cra-G1.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-D0up52cd.js";import"./useRender-DF-cvTnJ.js";import"./TooltipProvider-DtAKS2dE.js";import"./safePolygon-BkmjwbUA.js";import"./useFocus-CW56JPPF.js";import"./FloatingPortalLite-NuidKsAp.js";import"./usePositioner-Ck2op_yL.js";import"./DirectionContext-hiIylarO.js";import"./PopoverPopup-BBbIi-Ae.js";import"./useTriggerFocusGuards-Wto24-O9.js";import"./useTriggerSwitchTransition-DQTtC0-m.js";import"./useAnchoredPopupScrollLock-yRe6KBjU.js";import"./ToolbarRootContext-BIatfnJi.js";import"./PreviewCardPopup-CMb86G3t.js";import"./use-group-length-PDwzKduq.js";import"./thumbs-up-CB49MqUs.js";import"./ban-CK1Dvfdt.js";import"./index-B8k91cqS.js";import"./Indicator-DM2WRmnw.js";import"./Button-DiufFq6A.js";import"./loader-circle-DKeoubP4.js";import"./index-BQtWxsvZ.js";import"./helpers-CdYfp3Sn.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DEFoA5nT.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CmbXqsin.js";import"./scale-CJ5JGXEA.js";import"./flask-conical-De6kp0B2.js";import"./square-pen-Be1jlCfJ.js";import"./index-gARuyIcV.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
