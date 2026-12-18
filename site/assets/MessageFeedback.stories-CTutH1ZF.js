import{r as v,j as r}from"./iframe-BsWaDHqt.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-phY9uVQq.js";import{B}from"./button-BI5PFq43.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-Z7TopbTH.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-Dsg8y8Ys.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DYuWTeg1.js";import"./dialog-Cq8OonJ_.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CyCmkmy4.js";import"./overlay-events-kHXsfohN.js";import"./as-child-button-DEIPlSWz.js";import"./AlertDialogTrigger-XrSYPzpC.js";import"./DialogTrigger-DlwHB8Uj.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./useRenderElement-CvKsBIkS.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-P-2zoOBN.js";import"./useOnMount-80rbhp9Y.js";import"./useAnimationFrame-Cho3v70D.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BZREs-q4.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./reason-parts-DuLMboct.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./useValueAsRef-C9f1SXAP.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./useTransitionStatus-D8NKz7cX.js";import"./useValueChanged-Coqvi3_Q.js";import"./store-CDd-jmt-.js";import"./useButton-CSbK7IT3.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DBUiQmlb.js";import"./composite-DrRmP47D.js";import"./inertValue-luyojy8A.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./DialogRoot-D_FkMhY0.js";import"./x-BH94DT2E.js";import"./createLucideIcon-BwWV958F.js";import"./popover-slSVPtuk.js";import"./overlay-anchored-BE6CyFPT.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BVJbOfSe.js";import"./useRender-CK7ouiCC.js";import"./TooltipProvider-DrVKTXAq.js";import"./safePolygon-BfUCPz2V.js";import"./useFocus-DlhggLb5.js";import"./FloatingPortalLite-CWv7SJL4.js";import"./usePositioner-UbG21dYw.js";import"./DirectionContext-BntDsCmm.js";import"./PopoverPopup-BZEuB2eL.js";import"./useTriggerFocusGuards-BIVFRsnt.js";import"./useTriggerSwitchTransition-wNZG1PAF.js";import"./useAnchoredPopupScrollLock-DdkZOW0v.js";import"./ToolbarRootContext-CxH35gsu.js";import"./PreviewCardPopup-BekGOHQL.js";import"./use-group-length-y44E6DHu.js";import"./thumbs-up-BwFPW0D2.js";import"./ban-BXRX4y42.js";import"./index-B8k91cqS.js";import"./Indicator-BegOHyIk.js";import"./Button-BN6Edcgj.js";import"./loader-circle-D8zYGmHq.js";import"./index-BQtWxsvZ.js";import"./helpers-CSFEu19h.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-y1BVbk6H.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bix9Yv3h.js";import"./scale-Otj5PJNT.js";import"./flask-conical-BFG20fNr.js";import"./square-pen-rHmrNAyh.js";import"./index-Dpeu1R_6.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
