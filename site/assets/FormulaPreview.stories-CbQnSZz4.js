import{j as a}from"./iframe-YRJxU8gE.js";import{r as g}from"./ai-output-Sd-9xVRU.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-aH7jrrqO.js";import{B as b}from"./button-hhIKPq_p.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-CeKKydg3.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-paH6WG8P.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Cth5VXbo.js";import"./overlay-events-CtWjuC1Y.js";import"./as-child-button-BR2_nTZ4.js";import"./AlertDialogTrigger-DbIcvfoc.js";import"./DialogTrigger-ClzGpPHX.js";import"./useIsoLayoutEffect-3X58sVaN.js";import"./useRenderElement-8x492T6t.js";import"./useOpenInteractionType-Cs0zO_43.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Ch4rWnmE.js";import"./useOnMount-BA8t-rR3.js";import"./useAnimationFrame-DKCi3T6l.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CiILFgse.js";import"./index-Bh0OBY3s.js";import"./index-BFMQHWxK.js";import"./reason-parts-BGAujQ2W.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-isb9BvqI.js";import"./with-selector-1DJS1frk.js";import"./useValueAsRef-DXpVHNFz.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DoaIuyfV.js";import"./useOpenChangeComplete-DnKfY1Fm.js";import"./useTransitionStatus-BeSikODy.js";import"./useValueChanged-D7W9NKSl.js";import"./store-D8DgEj8z.js";import"./useButton-C63-WLYP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CGamgoMf.js";import"./composite-DrRmP47D.js";import"./inertValue-DaQszY9P.js";import"./usePopupHandleStore-7EvS5vHM.js";import"./DialogRoot-BQPU4_7U.js";import"./x-CRJAq0V0.js";import"./createLucideIcon-9sqS3ya1.js";import"./badge-D-WH5uw3.js";import"./index-B8k91cqS.js";import"./helpers-BB7dXyTZ.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-BsfNSMVc.js";import"./accordion-CTDYNeO_.js";import"./accordion-CX5mAG8V.js";import"./slot-DtmaXrlL.js";import"./useRender-ikfuXbbN.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-cXOjthi1.js";import"./useControlled-CI8lgqPY.js";import"./CompositeList-BLWuFubi.js";import"./useCompositeListItem-9xCW6ZT9.js";import"./useCollapsiblePanel-Dtt7J_Xt.js";import"./chevron-down-D3CKe1HT.js";import"./skeleton-D-FJh8c7.js";import"./use-api-BzRFxivh.js";import"./store-BA-wz8Ni.js";import"./index-BQtWxsvZ.js";import"./enums-BaI3UoN-.js";import"./schemas-C5jySIcZ.js";import"./scale-4Pr9E8rf.js";import"./flask-conical-Dq4f4lo4.js";import"./square-pen-rGxj-Rtz.js";import"./index-B9WXsEtf.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-Dg9SLrih.js";import"./request-BR2r1sjE.js";import"./trackPosthogEvent-sUlVPLTz.js";import"./package-x-BQ4UMoX3.js";import"./arrow-up-right-BldvAXZf.js";import"./chunk-WWGJGFF6-B5QHgGdu.js";import"./Indicator-DhTUT8Dm.js";import"./Button-C0yEvfTm.js";import"./loader-circle-B368YrH0.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const tr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
