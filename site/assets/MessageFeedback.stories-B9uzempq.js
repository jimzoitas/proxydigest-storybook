import{r as v,j as r}from"./iframe-D3pIidsu.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BRNyxWL1.js";import{B}from"./button-QKNjCkHI.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-FDiHUbaC.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BfW9zXgm.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DP5qTj9I.js";import"./dialog-VfAch_CC.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CPDXpPdT.js";import"./overlay-events-DDM41l3m.js";import"./as-child-button-zwmtprxj.js";import"./AlertDialogTrigger-CjDNNrbD.js";import"./DialogTrigger-XLo30wSE.js";import"./useIsoLayoutEffect-Df5ZU16Z.js";import"./useRenderElement-BvM6FtnP.js";import"./useOpenInteractionType-CoqEDSmK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-tlnq5QSv.js";import"./useOnMount-B-Y30Gqm.js";import"./useAnimationFrame-0aJsgPJ2.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-Bit35Lzj.js";import"./index-BTRuPAwt.js";import"./index-C47OQs3e.js";import"./reason-parts-ChcS7rda.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-tAmYmQso.js";import"./with-selector-BbsTUqys.js";import"./useValueAsRef-KBKeBDVy.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BNdwPbyW.js";import"./useOpenChangeComplete-DXbFiLUa.js";import"./useTransitionStatus-D_bPRChf.js";import"./useValueChanged-ChjeA-Va.js";import"./store-ymxBurwk.js";import"./useButton-C5blknwS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DJFmhM5g.js";import"./composite-DrRmP47D.js";import"./inertValue-Cv1ZIFWW.js";import"./usePopupHandleStore-DzOc4F9l.js";import"./DialogRoot-BnlPUWw-.js";import"./x-ASgunnQh.js";import"./createLucideIcon-I5Bt1XBP.js";import"./popover-BPww2RtZ.js";import"./overlay-anchored-gjjT3V-t.js";import"./numeric-defaults-CEb0hA8-.js";import"./slot-DNXUOYhi.js";import"./useRender-KrWdzQwH.js";import"./TooltipProvider-c75YCsZk.js";import"./safePolygon-BPffhyW_.js";import"./useFocus-DbIkiuxd.js";import"./FloatingPortalLite-C4EFydJQ.js";import"./usePositioner-BpnMWLA4.js";import"./DirectionContext-CK7Y1UEa.js";import"./PopoverPopup-TIlAoveY.js";import"./useTriggerFocusGuards-DtNvbKeR.js";import"./useTriggerSwitchTransition-BWlY7EYr.js";import"./useAnchoredPopupScrollLock-t0FESje1.js";import"./ToolbarRootContext-Dr3hjLiJ.js";import"./PreviewCardPopup-D1JcKpL7.js";import"./use-group-length-DhWdBc_C.js";import"./thumbs-up-Di3fnwt7.js";import"./ban-DbG70fxj.js";import"./index-B8k91cqS.js";import"./Indicator-BQ6Q8-ya.js";import"./Button-C9V10iXR.js";import"./loader-circle-D03f2t27.js";import"./index-BQtWxsvZ.js";import"./helpers-9HyG0D34.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-Bw296tYY.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BQdoIT-S.js";import"./scale-DfWAwvFx.js";import"./flask-conical-D6s1_lVk.js";import"./square-pen-DnhgefK3.js";import"./index-BP0u6u3s.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
