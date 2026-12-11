import{j as t}from"./iframe-D4Z_QVOC.js";import{r as w}from"./ai-output-D2MXrd18.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-39aKYOfT.js";import{B as b}from"./button-BeOMe5nx.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-Dg1fclK1.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-43aBLC9-.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CO4ANLic.js";import"./overlay-events-CbbQyqfI.js";import"./as-child-button-DA3gc127.js";import"./AlertDialogTrigger-V6-m_lQZ.js";import"./DialogTrigger--jMvNaqP.js";import"./useIsoLayoutEffect-ad5M-GzO.js";import"./useRenderElement-DVXTYfHt.js";import"./useOpenInteractionType-Bwv102aH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-BuYKcg7G.js";import"./useOnMount-BYwP8m6E.js";import"./useAnimationFrame-BV_rAwTi.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-zPf1nMn1.js";import"./index-CTjm8N94.js";import"./index-CF6xIeiT.js";import"./reason-parts-CR-pBi9O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-COkd6Jbr.js";import"./with-selector-DdDHNCsu.js";import"./useValueAsRef-CnoJ6eq3.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Bl9MoNzA.js";import"./useOpenChangeComplete-DAApeOQq.js";import"./useTransitionStatus-BQqR8Qdn.js";import"./useValueChanged-B2lUPDPG.js";import"./store-BcLBnOlM.js";import"./useButton-DoVOswW6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CkWcwYAh.js";import"./composite-DrRmP47D.js";import"./inertValue-BZN1iA13.js";import"./usePopupHandleStore--yVF43V-.js";import"./DialogRoot-BGabmeyb.js";import"./x-BIKYojrO.js";import"./createLucideIcon-0muDr7jN.js";import"./badge-BQ-VCzkn.js";import"./index-B8k91cqS.js";import"./helpers-0QOJh-EF.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-CLbHrTEI.js";import"./accordion-D57P_Hna.js";import"./accordion-C2vgpDg1.js";import"./slot-C_e7S_P8.js";import"./useRender-DYCvlQVo.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-C6Qs8c6n.js";import"./useControlled-B9C9yobd.js";import"./CompositeList-BWNRIClH.js";import"./useCompositeListItem-BkeLuVOP.js";import"./useCollapsiblePanel-CpQNCwEy.js";import"./chevron-down-De4yM-hC.js";import"./skeleton-BY_dWr5m.js";import"./use-api-C8gUC0V9.js";import"./store-ot661N9q.js";import"./index-BQtWxsvZ.js";import"./enums-C6qOgzp2.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-PlyAY4YO.js";import"./scale-JmMutgsD.js";import"./flask-conical-BJ5jV3Jk.js";import"./square-pen-BEcanWd4.js";import"./index-DhU-DojF.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-DFAOVLXJ.js";import"./request-C9o8_hqz.js";import"./trackPosthogEvent-DNKtqjZz.js";import"./package-x-BxVZBYxb.js";import"./arrow-up-right-BL5_nelf.js";import"./chunk-WWGJGFF6-BAwWQJqF.js";import"./badge-SgIsCOcl.js";import"./cn-M6QGW1UD.js";import"./Indicator-Ck382tUo.js";import"./Button-DyJI_Esu.js";import"./loader-circle-BnfVTYp5.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},s={},p={play:async({canvasElement:e})=>{const r=i(e).getByRole("button",{name:"@Oat cocoa drink"});await a(r).toHaveAttribute("data-variant","secondary"),r.focus(),await y.keyboard("{Enter}");const o=i(await i(document.body).findByRole("dialog"));await a(await o.findByText("Oat flour")).toBeVisible(),await a(await o.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await a(i(document.body).queryByRole("dialog")).not.toBeInTheDocument(),await a(r).toHaveFocus()}},m={args:{surface:"preview"},play:async({canvasElement:e})=>{await a(await i(e).findByText("Mix beverage")).toBeVisible()}},c={args:{surface:"preview"},parameters:{msw:{handlers:w("loading")}}},l={args:{surface:"preview"},parameters:{msw:{handlers:w("error")}},play:async({canvasElement:e})=>{await a(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},d={args:{surface:"preview"},parameters:{msw:{handlers:w("empty")}}},u={args:{surface:"preview",formulaId:""}},g={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},n={args:{surface:"preview"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const mention = within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    });
    await expect(mention).toHaveAttribute("data-variant", "secondary");
    mention.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
    await expect(mention).toHaveFocus();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const mr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,mr as __namedExportsOrder,pr as default};
