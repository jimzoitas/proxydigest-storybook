import{j as a}from"./iframe-i7J4H0i-.js";import{r as g}from"./ai-output-Iiws7jDV.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-dWu5hWLE.js";import{B as b}from"./button-C6WpZoYy.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-DzzDUJlR.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-5F36tz40.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DH_kJS7w.js";import"./overlay-events-Ai0gMEKO.js";import"./as-child-button-DKsGAs9f.js";import"./AlertDialogTrigger-BIE-8zn-.js";import"./DialogTrigger-BPteVdOg.js";import"./useIsoLayoutEffect-BEGvrGLH.js";import"./useRenderElement-C_4Sdob6.js";import"./useOpenInteractionType-DcDKqmg7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-Cb6ELCpy.js";import"./useOnMount-DluwfJR1.js";import"./useAnimationFrame-DwxE80BR.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-fjE7Ev60.js";import"./index-C9JHNWZB.js";import"./index-BqaEnZwZ.js";import"./reason-parts-BTqOeHbu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D3kb4OBI.js";import"./with-selector-BmO_npoF.js";import"./useValueAsRef-BSx7kni9.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CThhGMP0.js";import"./useOpenChangeComplete-vcK6Zjnm.js";import"./useTransitionStatus-BkwXnxbF.js";import"./useValueChanged-CcgPv7Q_.js";import"./store-DKmDz6oQ.js";import"./useButton-CcGZA7hR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CB4Hn50s.js";import"./composite-DrRmP47D.js";import"./inertValue-BtwVQ0Si.js";import"./usePopupHandleStore-B5MYUN4E.js";import"./DialogRoot-EMWPrJci.js";import"./x-CarLLnaM.js";import"./createLucideIcon-CTOGTvxC.js";import"./badge-CSyRPFNr.js";import"./index-B8k91cqS.js";import"./helpers-Cwr1IOUR.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-DMr_TXJj.js";import"./accordion-Bjfmcs1R.js";import"./accordion-DvfuvU1x.js";import"./slot-B-F0yDUH.js";import"./useRender-BwMPWdfR.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-DQ5K-jH-.js";import"./useControlled-BOGwylMK.js";import"./CompositeList-BNn6kUDB.js";import"./useCompositeListItem-LwntFrxI.js";import"./useCollapsiblePanel-Bvzhc5aN.js";import"./chevron-down-Dka2rMZZ.js";import"./skeleton-Ctjuo9M2.js";import"./use-api-CWmp-GHJ.js";import"./store-yIgevE6K.js";import"./index-BQtWxsvZ.js";import"./enums-CvU4C0To.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bm7ucAMs.js";import"./scale-woGlsM92.js";import"./flask-conical-BdnJ2YHX.js";import"./square-pen-Dp4_WDMF.js";import"./index-Bi7BLDNs.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-BscJZk5P.js";import"./request-DVPLWI3s.js";import"./trackPosthogEvent-DVoGloAy.js";import"./package-x-D4CbNMIr.js";import"./arrow-up-right-DFLw6cz6.js";import"./chunk-WWGJGFF6-BSyBP2J-.js";import"./Indicator-DDNXbtEa.js";import"./Button-D3baDISc.js";import"./loader-circle-BeAwM5VX.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const nr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
}`,...t.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...t.parameters?.docs?.description}}};const sr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{u as Anatomy,t as AnatomyPreview,l as Empty,c as Error,m as Loading,d as NoIdentifier,s as OpenMention,n as Playground,p as Processing,sr as __namedExportsOrder,nr as default};
