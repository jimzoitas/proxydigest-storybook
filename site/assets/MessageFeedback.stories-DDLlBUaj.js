import{r as v,j as r}from"./iframe-D52HIzNA.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DLjuKoDW.js";import{B}from"./button-4vvihD4_.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-u_QbX3n9.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CvGxib8B.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-njfUAeig.js";import"./dialog-BZl1szI9.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-tiTCTpDC.js";import"./overlay-events-BlWWV7jY.js";import"./as-child-button-CsrearLv.js";import"./AlertDialogTrigger-DMbf7stx.js";import"./DialogTrigger-CCP-XyGu.js";import"./useIsoLayoutEffect-A2kRieax.js";import"./useRenderElement-3P22fAui.js";import"./useOpenInteractionType-mAH4Dv7C.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BpXq7kct.js";import"./useOnMount-rNbKPzy4.js";import"./useAnimationFrame-CZqsNbwH.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CGFEybf3.js";import"./index-UBGslRZB.js";import"./index-C4sQyWl-.js";import"./reason-parts-BNGTHD7g.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BC_cRVGU.js";import"./with-selector-C7sZOiS8.js";import"./useValueAsRef-DF-bMjg5.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C6OqcoIE.js";import"./useOpenChangeComplete-k0Aat7aG.js";import"./useTransitionStatus-DcFHpfdx.js";import"./useValueChanged-BdHyllZK.js";import"./store-DPSiH-yg.js";import"./useButton-SXOSi1lZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BK4dNp5-.js";import"./composite-DrRmP47D.js";import"./inertValue-B5_nbqQ5.js";import"./usePopupHandleStore-lKBAt78W.js";import"./DialogRoot-DWFq8ZKT.js";import"./x-Y2ithLdF.js";import"./createLucideIcon-5wMADCNS.js";import"./popover-BHOGpUgZ.js";import"./overlay-anchored-Bs34pb1Z.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-C5X5g4bu.js";import"./useRender-BznO1try.js";import"./TooltipProvider-XEd42Q9R.js";import"./safePolygon-BQYilgtJ.js";import"./useFocus-D1DV0HPM.js";import"./FloatingPortalLite-DWDg53cc.js";import"./usePositioner-ChNBaPSy.js";import"./DirectionContext-DslVTnxo.js";import"./PopoverPopup-Cre_jtzB.js";import"./useTriggerFocusGuards-13AOvvkg.js";import"./useTriggerSwitchTransition-LkCmisKy.js";import"./useAnchoredPopupScrollLock-CN_cBgHJ.js";import"./ToolbarRootContext-DLugN4tM.js";import"./PreviewCardPopup-BvpX80ln.js";import"./use-group-length--kbu4hGF.js";import"./thumbs-up--roSXjav.js";import"./ban-BIt3Pmvz.js";import"./index-B8k91cqS.js";import"./Indicator-C8MW6z1q.js";import"./Button-RFZ5MTK8.js";import"./loader-circle-D7fMcG78.js";import"./index-BQtWxsvZ.js";import"./helpers-BuPOIdFZ.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DXBXS1i5.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CcOWYvL7.js";import"./scale-DMvYCKqo.js";import"./flask-conical-5yGjgrP3.js";import"./square-pen-DX1S5RY3.js";import"./index-BMhGMCg9.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
