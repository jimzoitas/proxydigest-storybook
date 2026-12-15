import{r as l,j as o}from"./iframe-BJPhTSVj.js";/* empty css                      */import{R as c,a as d,b as u}from"./reasoning-markdown-BwJRhRqw.js";import{B as g}from"./button-Cg-MuvAa.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./ai-markdown-Bz_MQiV9.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./constants-_pE4wszD.js";import"./table-cell-sizing-quHNRlmD.js";import"./source-basic-D-J_InfJ.js";import"./source-COgItDZP.js";import"./numeric-defaults-BaDIK_fA.js";import"./hover-card-OBMzc8ZI.js";/* empty css                 */import"./overlay-anchored-150Ig__P.js";import"./slot-Drp2yGi9.js";import"./useRender-Cs-Hjgoe.js";import"./useRenderElement-C3-wVARa.js";import"./TooltipProvider-BVVNTlo_.js";import"./ReactStore-CU6rNl4v.js";import"./index-Cwryxs7i.js";import"./index-Dw4PVXox.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-AyFcZmhC.js";import"./useIsoLayoutEffect-oPjJkccr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BX9w6pgK.js";import"./with-selector-tnsxTcxS.js";import"./FloatingRootStore-CO-ezAg_.js";import"./useOpenChangeComplete-CIZis-_p.js";import"./useAnimationFrame-DSEFFSA4.js";import"./useOnMount-Dxorz7qB.js";import"./useTimeout-BChmvQ44.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C3AGCTBL.js";import"./store-CrTFbota.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DU5ViY2x.js";import"./useBaseUiId-BDhvD_JV.js";import"./safePolygon-1RJdt3bi.js";import"./useFocus-DKQPRMwK.js";import"./usePopupHandleStore-BjSNhxX6.js";import"./FloatingPortalLite-aCBjGBjr.js";import"./usePositioner-QTRGItTu.js";import"./DirectionContext-ByosEJuG.js";import"./as-child-button-C8JXihFp.js";import"./overlay-events-BSBiraut.js";/* empty css                            */import"./PopoverPopup-Hxi0FgL0.js";import"./useButton-DXs3YpkN.js";import"./useTriggerFocusGuards-CU7syQZY.js";import"./useOpenInteractionType-BdEbghJ0.js";import"./useValueChanged-DA8EmtLD.js";import"./inertValue-DMgehDWc.js";import"./useTriggerSwitchTransition-B1imS0ED.js";import"./useAnchoredPopupScrollLock-BLsQlJus.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-WOg6MjJL.js";import"./PreviewCardPopup-Du04eRw9.js";import"./use-group-length-Dk3_uei2.js";import"./store-0vYznFfi.js";import"./index-BQtWxsvZ.js";import"./helpers-CmUxDkNR.js";import"./format-D69T2INk.js";import"./enums-cPLidBWl.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C0kmPxCq.js";import"./createLucideIcon-CH0PnAE3.js";import"./scale-CU2WAbjB.js";import"./flask-conical-BvfGWnnv.js";import"./square-pen-Di2eBWxc.js";import"./index-Ce-q1N00.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./Typography-BiqCRYlS.js";import"./tooltip-DASLBg3a.js";import"./code-block-Cntyxhmx.js";import"./bundle-full-KU5bP7Fq.js";import"./index-ByhRK_9F.js";import"./index-2ma4wKeH.js";import"./popover-Cp2KHAr2.js";import"./useTranslation-Ckr9LGnr.js";import"./chevron-right-B55ITK7J.js";import"./index-CjEvwGdB.js";import"./index-CHLdSE5x.js";import"./collapsible-iPtYZwMA.js";import"./CollapsiblePanel-Bm-XNCIu.js";import"./useCollapsiblePanel-yT0bmC0B.js";import"./useControlled-CYSaRgbl.js";import"./chevron-down-vTDqNmhx.js";import"./aiAssistant.selectors-BOFLivUo.js";import"./index-B8k91cqS.js";import"./Indicator-BaNhYaNR.js";import"./Button-BLN0ALyu.js";import"./loader-circle-DBaXsoiy.js";const{expect:m,userEvent:p,within:x}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,n]=l.useState(e.open);return l.useEffect(()=>n(e.open),[e.open]),o.jsxs("div",{className:"pf-story-contained-grid",children:[o.jsxs(c,{open:t,onOpenChange:n,isStreaming:e.isStreaming,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{markdown:e.markdown,children:e.content})]}),o.jsx("output",{"aria-label":"Disclosure state",children:t?"Expanded":"Collapsed"}),o.jsx(g,{variant:"outline",onClick:()=>n(e.open),children:"Reset example"})]})}const ue={title:"Components/ProxyAI/Reasoning Disclosure",id:"components-ai-conversation-reasoning-disclosure",component:h,tags:["autodocs"],args:{open:!1,markdown:!0,content:"**User-facing rationale:** compare sweetness and texture against the stated constraints.",isStreaming:!1},argTypes:{open:{control:"boolean"},markdown:{control:"boolean"},content:{control:"text"},isStreaming:{control:"boolean"}},parameters:{docs:{description:{component:"Reasoning uses open/onOpenChange for controlled disclosure, or internal state when open is omitted. isStreaming automatically opens/closes only the uncontrolled version. ReasoningTrigger supplies the toggle; ReasoningContent supports markdown, contentClassName and HTML props. The playground deliberately controls open, so its control updates live; it does not simulate model reasoning. Supply a user-facing explanation or progress summary. Content remains authored by the host, and stream lifecycle is not a backend connection."}}}},r={play:async({canvasElement:e})=>{const t=x(e),n=t.getByRole("button",{name:"Response explanation"});await p.click(n),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Expanded"),await p.keyboard("{Enter}"),await m(t.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed")}},a={args:{open:!0}},i={args:{open:!0,markdown:!1,content:"A concise explanation supplied by the host."}},s={render:function(){const[t,n]=l.useState(!1);return o.jsxs("div",{className:"pf-story-grid",children:[o.jsx(g,{onClick:()=>n(y=>!y),children:t?"Finish local stream":"Start local stream"}),o.jsxs(c,{isStreaming:t,children:[o.jsx(d,{children:"Response explanation"}),o.jsx(u,{children:"Local progress summary; no model request."})]}),o.jsx("output",{children:t?"Streaming":"Idle"})]})},play:async({canvasElement:e})=>{const t=x(e);await p.click(t.getByRole("button",{name:"Start local stream"})),await m(t.getByRole("button",{name:"Finish local stream"})).toBeVisible(),await p.click(t.getByRole("button",{name:"Finish local stream"})),await m(t.getByRole("button",{name:"Start local stream"})).toBeVisible()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const trigger = c.getByRole("button", {
      name: "Response explanation"
    });
    await userEvent.click(trigger);
    await expect(c.getByLabelText("Disclosure state")).toHaveTextContent("Expanded");
    await userEvent.keyboard("{Enter}");
    await expect(c.getByLabelText("Disclosure state")).toHaveTextContent("Collapsed");
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    markdown: false,
    content: "A concise explanation supplied by the host."
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: function Streaming() {
    const [streaming, setStreaming] = useState(false);
    return <div className="pf-story-grid">
        <Button onClick={() => setStreaming(value => !value)}>
          {streaming ? "Finish local stream" : "Start local stream"}
        </Button>
        <Reasoning isStreaming={streaming}>
          <ReasoningTrigger>Response explanation</ReasoningTrigger>
          <ReasoningContent>
            Local progress summary; no model request.
          </ReasoningContent>
        </Reasoning>
        <output>{streaming ? "Streaming" : "Idle"}</output>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Start local stream"
    }));
    await expect(c.getByRole("button", {
      name: "Finish local stream"
    })).toBeVisible();
    await userEvent.click(c.getByRole("button", {
      name: "Finish local stream"
    }));
    await expect(c.getByRole("button", {
      name: "Start local stream"
    })).toBeVisible();
  }
}`,...s.parameters?.docs?.source}}};const ge=["Playground","Expanded","PlainText","UncontrolledStreaming"];export{a as Expanded,i as PlainText,r as Playground,s as UncontrolledStreaming,ge as __namedExportsOrder,ue as default};
