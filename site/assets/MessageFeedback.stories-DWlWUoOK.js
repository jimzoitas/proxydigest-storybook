import{r as v,j as r}from"./iframe-XxF9dt-U.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CvQ4EInP.js";import{B}from"./button-BIavwelv.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-DxMsJ8OS.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-4Yu9A0IR.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BL-GQEgp.js";import"./dialog-C8537rlr.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-PZvtJ0Z-.js";import"./overlay-events-C_44Td5C.js";import"./as-child-button-CsZ6P6WT.js";import"./AlertDialogTrigger-DSq-ExmV.js";import"./DialogTrigger-DEWWy6xP.js";import"./useIsoLayoutEffect-C9hI8q6D.js";import"./useRenderElement-BpZaHMlo.js";import"./useOpenInteractionType-Cp0ay4zm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-S7T4Hso9.js";import"./useOnMount-CNC2t8lt.js";import"./useAnimationFrame-BXLZTBJy.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CCeoLRuS.js";import"./index-DQFL-ofj.js";import"./index-i0oDW5Fb.js";import"./reason-parts-DHLvyp9G.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cg7VvDri.js";import"./with-selector-BIhIWiBv.js";import"./useValueAsRef-B4eak_Um.js";import"./FloatingRootStore-C2nwFtV8.js";import"./useOpenChangeComplete-Bntxk6g_.js";import"./useTransitionStatus-DjaGd8wN.js";import"./useValueChanged-CyWjYTC8.js";import"./store-CgkvZq98.js";import"./useButton-eDY9yGZj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-e8JRI_Ie.js";import"./composite-DrRmP47D.js";import"./inertValue-DuLESTUs.js";import"./usePopupHandleStore-WGC7qMO_.js";import"./DialogRoot-BI0Fv_N_.js";import"./x-BIlvRRgG.js";import"./createLucideIcon-CJOPoxbb.js";import"./popover-CZLbryM-.js";import"./overlay-anchored-BqfAEK1B.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-DKQtt2E_.js";import"./useRender-ICZryJYN.js";import"./TooltipProvider-B1lIUkjQ.js";import"./safePolygon-UlnLhuIe.js";import"./useFocus-5VJ3CM5K.js";import"./FloatingPortalLite-CQrLonvi.js";import"./usePositioner-Cuq9Ihmb.js";import"./DirectionContext-CZz6ZfO6.js";import"./PopoverPopup-BDHEaeuH.js";import"./useTriggerFocusGuards-DnljF4S0.js";import"./useTriggerSwitchTransition-D_ztf55-.js";import"./useAnchoredPopupScrollLock-DwLcaka1.js";import"./ToolbarRootContext-DopDBvSZ.js";import"./PreviewCardPopup-wW91fo1C.js";import"./use-group-length-Cenc7U-o.js";import"./thumbs-up-B1oMpDx6.js";import"./ban-QAJigvQi.js";import"./index-B8k91cqS.js";import"./Indicator-Vy9m_XVM.js";import"./Button-BE4aXHh3.js";import"./loader-circle-CGsCx9vp.js";import"./index-BQtWxsvZ.js";import"./helpers-PIIN4VC8.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DUVPksAz.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-5p8kxPLd.js";import"./scale-Boxt5AFN.js";import"./flask-conical-DhdqRow-.js";import"./square-pen-CCFvu1zd.js";import"./index-CA-UZe9F.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
