import{j as t}from"./iframe-Cp_sHRq3.js";import{r as w}from"./ai-output-R7oFtQqg.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-CTjPtPJw.js";import{B as b}from"./button-B-HdopbU.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-QdqgntVz.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-DKjl3x_N.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-TmL2k6VK.js";import"./overlay-events-VGQeK2Be.js";import"./as-child-button-BEl8YwZX.js";import"./AlertDialogTrigger-BT59FIm-.js";import"./DialogTrigger-Dnw_euZV.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./useRenderElement-BLf1H7vI.js";import"./useOpenInteractionType-DINnVki6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CDglJLiK.js";import"./useOnMount-Co2MH6RN.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-ppjwMVST.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./reason-parts-OyOrnHTE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-CbN2exqg.js";import"./with-selector-CTJvd00K.js";import"./useValueAsRef-BI9jorix.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-C5AEVfDp.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./useTransitionStatus-CwLH58ti.js";import"./useValueChanged-c_6qHEap.js";import"./store-DV-dZYOu.js";import"./useButton-BJyDTRDn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-I7iAphPN.js";import"./composite-DrRmP47D.js";import"./inertValue-fJAo3mFH.js";import"./usePopupHandleStore-JlAm-gD5.js";import"./DialogRoot-nnjOmfxn.js";import"./x-7opR1ftB.js";import"./createLucideIcon-DLHfsfLR.js";import"./badge-Dvfi_Jqp.js";import"./index-B8k91cqS.js";import"./helpers-CAq86rWQ.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-bJ8zCvy9.js";import"./accordion-BacZb8u8.js";import"./accordion-DPsvGhpd.js";import"./slot-BFyHU8sF.js";import"./useRender-DTSzhKjJ.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-Wok3qlps.js";import"./useControlled-BNdYV6BB.js";import"./CompositeList-BqjA8Yy1.js";import"./useCompositeListItem-BUHTgY36.js";import"./useCollapsiblePanel-BkAtqeRU.js";import"./chevron-down-d3xmwFG8.js";import"./skeleton-DXIsipp4.js";import"./use-api-7U1Xd-en.js";import"./store-DM9n8yme.js";import"./index-BQtWxsvZ.js";import"./enums-Cpj6pyaa.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DN_kxXQm.js";import"./scale-_k9kJnPM.js";import"./flask-conical-C5d5mlV5.js";import"./square-pen-DQ07G-2F.js";import"./index-wo0HBtiK.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./jsonApiHandler-xaLX4ayO.js";import"./request-B7iRiwqp.js";import"./trackPosthogEvent-BrTzuVaf.js";import"./package-x-CLU3b1LO.js";import"./arrow-up-right-FW_gVzdA.js";import"./chunk-WWGJGFF6-B_1UiK3m.js";import"./badge-Dwxh4SB7.js";import"./cn-M6QGW1UD.js";import"./Indicator-DZmk1Qhn.js";import"./Button-ByVFBI5d.js";import"./loader-circle-CWXd41I_.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
