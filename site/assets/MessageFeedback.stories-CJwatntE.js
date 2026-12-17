import{r as v,j as r}from"./iframe-DNGbE1LD.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BQLq1RVq.js";import{B}from"./button-DyQ1WScQ.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-BR2jn-Y0.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DBK6xGSQ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CSmispU0.js";import"./dialog-BTqIKjSe.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-B9jOivNK.js";import"./overlay-events-CHNE-1Qt.js";import"./as-child-button-BnzVM2ch.js";import"./AlertDialogTrigger-pqb2FH16.js";import"./DialogTrigger-ZZU4nbLW.js";import"./useIsoLayoutEffect-BKkh4FrF.js";import"./useRenderElement-BU5eSnX0.js";import"./useOpenInteractionType-Sutm94Zu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-g5d6-SBu.js";import"./useOnMount-COy-Y2DG.js";import"./useAnimationFrame-phmEvV0_.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-D6HwXnDo.js";import"./index-B22kCPBp.js";import"./index-DPFjA0pr.js";import"./reason-parts-TrAE7qLO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D07FUeZw.js";import"./with-selector-BoAQouZ1.js";import"./useValueAsRef-CjDRhE-R.js";import"./FloatingRootStore-C3hxUQw-.js";import"./useOpenChangeComplete-Cp1Bf1og.js";import"./useTransitionStatus-CtQ-HSPu.js";import"./useValueChanged-Dd8WnPO7.js";import"./store-DA_P7tTn.js";import"./useButton-DRxfknKv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-C4ffB2c5.js";import"./composite-DrRmP47D.js";import"./inertValue-D5oyfrrI.js";import"./usePopupHandleStore-DiMQnzMs.js";import"./DialogRoot-bK9zkqlY.js";import"./x-D_1YO2qy.js";import"./createLucideIcon-CG0royjr.js";import"./popover-BRATDf2j.js";import"./overlay-anchored-CrZ7G3cu.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-BnEy1-2Q.js";import"./useRender-s5bscHHD.js";import"./TooltipProvider-BPc0bhb2.js";import"./safePolygon-Bu-vTm4Z.js";import"./useFocus-CzswGqjN.js";import"./FloatingPortalLite-CO2HQfSb.js";import"./usePositioner-CV3pICWF.js";import"./DirectionContext-uT4LEA0a.js";import"./PopoverPopup-CQFJmjuL.js";import"./useTriggerFocusGuards-DrhNAPRK.js";import"./useTriggerSwitchTransition-BXtNQRQr.js";import"./useAnchoredPopupScrollLock-D7sC2kZk.js";import"./ToolbarRootContext-N28Ly9GM.js";import"./PreviewCardPopup-CpQJUzmd.js";import"./use-group-length-OHNp3Ow_.js";import"./thumbs-up-h4hyAiJj.js";import"./ban-CFg9hEXV.js";import"./index-B8k91cqS.js";import"./Indicator-B2muRS-7.js";import"./Button-jqU5aoF3.js";import"./loader-circle-DYegykAa.js";import"./index-BQtWxsvZ.js";import"./helpers-BHeLqdNy.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-_5Ft2hXb.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-oy7Ol5Sb.js";import"./scale-CJMG1BkD.js";import"./flask-conical-WnZfplda.js";import"./square-pen-DcirOzPL.js";import"./index-BUiFx_x_.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
