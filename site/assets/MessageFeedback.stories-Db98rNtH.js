import{r as v,j as r}from"./iframe-BHTM7ICb.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CMjCXGuu.js";import{B}from"./button-D03WDxHs.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-Bd-GaJ7A.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-C4JbmH-t.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BZ4kpzhZ.js";import"./dialog-RJoP9Zsj.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BhrAxLsU.js";import"./overlay-events-BoFjlnqK.js";import"./as-child-button-Bv5fGdme.js";import"./AlertDialogTrigger-cABiJl3a.js";import"./DialogTrigger-DZ4cBQRw.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./useRenderElement-DAc_evNv.js";import"./useOpenInteractionType-BE8N5s9f.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DTNTl38g.js";import"./useOnMount-D8dnaa7J.js";import"./useAnimationFrame-BWFXTg9O.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-j6EUT8N4.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./reason-parts-rs4Ho6Q4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BNECF3LD.js";import"./with-selector-B-uzoqSb.js";import"./useValueAsRef-CRQZ4rPz.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BZS18lq2.js";import"./useOpenChangeComplete-BakFGN74.js";import"./useTransitionStatus-gFK3WbZy.js";import"./useValueChanged-BumPvHZR.js";import"./store-Da_0VK7u.js";import"./useButton-DE3X1SSh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DWTfcxuz.js";import"./composite-DrRmP47D.js";import"./inertValue-1sdK9tIp.js";import"./usePopupHandleStore-B8Si4Gct.js";import"./DialogRoot-BXN-E7Nj.js";import"./x-C3CR4xBS.js";import"./createLucideIcon-Dyjsqi2X.js";import"./popover-B94DRdUF.js";import"./overlay-anchored-D-MTUNCS.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-Cvjo6Gf2.js";import"./useRender-UUjKcALz.js";import"./TooltipProvider-D6HmEtde.js";import"./safePolygon-Bn5ZXwCl.js";import"./useFocus-BghVD749.js";import"./FloatingPortalLite-C0ZzjZWB.js";import"./usePositioner-2TKNVUWI.js";import"./DirectionContext-Byd0PSVg.js";import"./PopoverPopup-BegDvYIe.js";import"./useTriggerFocusGuards-DHGTsR0y.js";import"./useTriggerSwitchTransition-XPU3Ei6Z.js";import"./useAnchoredPopupScrollLock-CfO053qD.js";import"./ToolbarRootContext-BIeCjaT1.js";import"./PreviewCardPopup-dezlBl7u.js";import"./use-group-length-DBSHiot9.js";import"./thumbs-up-CqkRTyrz.js";import"./ban-vpG4VrkD.js";import"./index-B8k91cqS.js";import"./Indicator-DMe9DXMG.js";import"./Button-DhaVe3Pc.js";import"./loader-circle-Dr6-wuvG.js";import"./index-BQtWxsvZ.js";import"./helpers-CZoC0PK5.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BtIY51_x.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CizYmaU8.js";import"./scale-CeZp9ev8.js";import"./flask-conical-B8YkDI05.js";import"./square-pen-CtQWcd_y.js";import"./index-D5ffGF5e.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
