import{r as v,j as r}from"./iframe-yIhSlcuK.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CLktDcJu.js";import{B}from"./button-yepMtiBO.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-NNiygonr.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CRjgOdPP.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-D-oXNeMi.js";import"./dialog-BgpB1dzZ.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DJ8wMpyy.js";import"./overlay-events-B59uMAwH.js";import"./as-child-button-D4bfVOtS.js";import"./AlertDialogTrigger-Bt8M_m-A.js";import"./DialogTrigger-1f6CK6oo.js";import"./useIsoLayoutEffect-rHwyMDpf.js";import"./useRenderElement-CwkcOV9B.js";import"./useOpenInteractionType-V-VQBu4L.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Cdiq6E_6.js";import"./useOnMount-CvC6ii5B.js";import"./useAnimationFrame-CEkCk-7y.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CRwvXT9T.js";import"./index-Y4p19Vab.js";import"./index-kToMZJJs.js";import"./reason-parts-DAprvRA2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BlmNARWe.js";import"./with-selector-CXWnBSGX.js";import"./useValueAsRef-Dkuvnyzj.js";import"./FloatingRootStore-BmDN3wso.js";import"./useOpenChangeComplete-CLJ5plyY.js";import"./useTransitionStatus-BVi0KJTv.js";import"./useValueChanged-Cmz4QnJD.js";import"./store-D1KvaNz_.js";import"./useButton-Ck2ohobw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B2lTwNQi.js";import"./composite-DrRmP47D.js";import"./inertValue-B_30nRaM.js";import"./usePopupHandleStore-1nKDLnOk.js";import"./DialogRoot-DdHGwn0J.js";import"./x-DVtovZRF.js";import"./createLucideIcon-BSpqh-gR.js";import"./popover-CxXTF3KI.js";import"./overlay-anchored-Cyr7ATZ-.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-B_od66lB.js";import"./useRender-jEz2EVWM.js";import"./TooltipProvider-CAxVy5mJ.js";import"./safePolygon-49aIUWdK.js";import"./useFocus-B2t-AtsC.js";import"./FloatingPortalLite-DOHmDiMn.js";import"./usePositioner-DgyNskIs.js";import"./DirectionContext-z7_rgODM.js";import"./PopoverPopup-BzL3wNM2.js";import"./useTriggerFocusGuards-DGNR-lPn.js";import"./useTriggerSwitchTransition-DnDLiSlN.js";import"./useAnchoredPopupScrollLock-CcpCJg3_.js";import"./ToolbarRootContext-CnruQnP1.js";import"./PreviewCardPopup-zDH9ezUn.js";import"./use-group-length-Bg9NDwB0.js";import"./thumbs-up-DFLzFNR8.js";import"./ban-xf3EuoXd.js";import"./index-B8k91cqS.js";import"./Indicator-CGWRX1cB.js";import"./Button-CZl-10NI.js";import"./loader-circle-BWutFZaI.js";import"./index-BQtWxsvZ.js";import"./helpers-BRPxOyej.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Wga9Xo3x.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-kxl4Y-Sx.js";import"./scale-Bb1FVp7b.js";import"./flask-conical-vFcbGs65.js";import"./square-pen-BU7KLPJk.js";import"./index-8KMTUz3I.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
