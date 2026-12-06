import{j as a}from"./iframe-C5hSGEMd.js";import{r as g}from"./ai-output-BaRx4JEI.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-C8SwYg79.js";import{B as b}from"./button-B9HOJWHP.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-8_QFsuLq.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-DINa7keD.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-B61eI6nI.js";import"./overlay-events-B5uNlakC.js";import"./as-child-button-dfG98QUR.js";import"./AlertDialogTrigger-BQ7Xcf_t.js";import"./DialogTrigger-BTzS0bzV.js";import"./useIsoLayoutEffect-sf6Ri0Ko.js";import"./useRenderElement-91sbfstb.js";import"./useOpenInteractionType-td8pbZZB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DG2CBzix.js";import"./useOnMount-BXKNotY5.js";import"./useAnimationFrame-DC8BapJk.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-ZmOVDXYN.js";import"./index-vjK8kq8c.js";import"./index-DyeoQha9.js";import"./reason-parts-DuWnTpOt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DgR67neW.js";import"./with-selector-BA9pvVkn.js";import"./useValueAsRef-0coIDrWx.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-1LxXjCm2.js";import"./useOpenChangeComplete-Bb1ETHw5.js";import"./useTransitionStatus-bt27XNFw.js";import"./useValueChanged-CwexUIyj.js";import"./store-BdbGoYlY.js";import"./useButton-BrW_urCb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DdbpgcLp.js";import"./composite-DrRmP47D.js";import"./inertValue-CsRENXiM.js";import"./usePopupHandleStore-fLs6yxxb.js";import"./DialogRoot-B6WbXLPQ.js";import"./x-Ba9pZCqh.js";import"./createLucideIcon-C-mYzgRz.js";import"./badge-Bnmu-lzk.js";import"./index-B8k91cqS.js";import"./helpers-DV5butm0.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-D0XTi9tA.js";import"./accordion-CMGb_BCC.js";import"./accordion-BHQC0zke.js";import"./slot-2HwsrXjU.js";import"./useRender-D19_TQd8.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DT-Jj9hF.js";import"./useControlled-CLtUPRPb.js";import"./CompositeList-BgmNasc_.js";import"./useCompositeListItem-OysO2I_B.js";import"./useCollapsiblePanel-C1liY-7E.js";import"./chevron-down-B0ll_1fn.js";import"./skeleton-ClI_9o80.js";import"./use-api-D3jzRDSb.js";import"./store-BOG8Ea1Y.js";import"./index-BQtWxsvZ.js";import"./enums-okWT-gZu.js";import"./schemas-C5jySIcZ.js";import"./scale-_OoAGDtv.js";import"./flask-conical-7zIFdEvj.js";import"./square-pen-BoIKT_03.js";import"./index-4cH5fZTC.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-BktR6qxV.js";import"./request-DO-3yF6m.js";import"./trackPosthogEvent-CQYLYx_B.js";import"./package-x-awCK7pv6.js";import"./arrow-up-right-BUYwz0SL.js";import"./chunk-WWGJGFF6-_lfvzY4-.js";import"./Indicator-BB3hNJCf.js";import"./Button-2GwTIXBd.js";import"./loader-circle-Cqm_t5cU.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},n={},s={play:async({canvasElement:e})=>{await y.click(i(e).getByRole("button",{name:"@Oat cocoa drink"}));const r=i(await i(document.body).findByRole("dialog"));await o(await r.findByText("Oat flour")).toBeVisible(),await o(await r.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await o(i(document.body).queryByRole("dialog")).not.toBeInTheDocument()}},p={args:{surface:"preview"},play:async({canvasElement:e})=>{await o(await i(e).findByText("Mix beverage")).toBeVisible()}},m={args:{surface:"preview"},parameters:{msw:{handlers:g("loading")}}},c={args:{surface:"preview"},parameters:{msw:{handlers:g("error")}},play:async({canvasElement:e})=>{await o(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},l={args:{surface:"preview"},parameters:{msw:{handlers:g("empty")}}},d={args:{surface:"preview",formulaId:""}},u={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},t={args:{surface:"preview"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("error")
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Local recipe preview unavailable")).toBeVisible();
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "dialog"
  },
  parameters: {
    docs: {
      description: {
        story: "Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."
      }
    }
  }
}`,...u.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...t.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...t.parameters?.docs?.description}}};const or=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{u as Anatomy,t as AnatomyPreview,l as Empty,c as Error,m as Loading,d as NoIdentifier,s as OpenMention,n as Playground,p as Processing,or as __namedExportsOrder,tr as default};
