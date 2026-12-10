import{j as a}from"./iframe-BOeViK3F.js";import{r as g}from"./ai-output-CkJmf6Jn.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-8A3aQjqr.js";import{B as b}from"./button-CT7844Rp.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-CDcolE3c.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-BV3rX4vd.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-D7jr_o__.js";import"./overlay-events-CqLvtqRl.js";import"./as-child-button-CInJR-hV.js";import"./AlertDialogTrigger-Rq8kR_Dv.js";import"./DialogTrigger-Do7fbuxy.js";import"./useIsoLayoutEffect-BWamCV5m.js";import"./useRenderElement-CunoHyVm.js";import"./useOpenInteractionType-BfmA0C81.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-D_AVHOK7.js";import"./useOnMount-CNo1-Rxv.js";import"./useAnimationFrame-DhG3GlBo.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-D_vRC_4r.js";import"./index-EhnpiE3I.js";import"./index-BLA9hec2.js";import"./reason-parts-DJ6yU_Kx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BKmzl7DZ.js";import"./with-selector-iPJOBHOF.js";import"./useValueAsRef-B52oWguO.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D09T-XRi.js";import"./useOpenChangeComplete-DJzH64cT.js";import"./useTransitionStatus-DtgshQTz.js";import"./useValueChanged-PJHAD-Tr.js";import"./store-DTE3N7o8.js";import"./useButton-u_f0FtJ1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BtN52xcA.js";import"./composite-DrRmP47D.js";import"./inertValue-CNgW5Qnh.js";import"./usePopupHandleStore-C18nUEdA.js";import"./DialogRoot-BfyjiTpc.js";import"./x-DUIzNqsq.js";import"./createLucideIcon-CnpZjl7h.js";import"./badge-D3DoROcH.js";import"./index-B8k91cqS.js";import"./helpers-9XXlYAun.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-DjswYjcp.js";import"./accordion-D9UJ2lLH.js";import"./accordion-BoEjQQ-a.js";import"./slot-Bj95RXaa.js";import"./useRender-DHS8OZvd.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-krhYnwCj.js";import"./useControlled-CvBwikK2.js";import"./CompositeList-BfbkCMIY.js";import"./useCompositeListItem-DtpShkMz.js";import"./useCollapsiblePanel-ynigV4Jb.js";import"./chevron-down-CgKIm4j5.js";import"./skeleton-BSQV3bfT.js";import"./use-api-DnjOIy1t.js";import"./store-CsczHd_4.js";import"./index-BQtWxsvZ.js";import"./enums-D-jsleH9.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BigGu-k8.js";import"./scale-BatD9kMc.js";import"./flask-conical-BVOcGHe7.js";import"./square-pen-DdOuSmNF.js";import"./index-DnZcrk8g.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-Ca0hysIw.js";import"./request-DPAiEj5X.js";import"./trackPosthogEvent-OAtMqFkT.js";import"./package-x-Cg8Cag1-.js";import"./arrow-up-right-CJ80qX6M.js";import"./chunk-WWGJGFF6-DLTiB8Lv.js";import"./Indicator-BgGh7oT7.js";import"./Button-DbLw-6Za.js";import"./loader-circle-Cs7xFb2i.js";const{expect:o,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:w}){return a.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?a.jsx(h,{formulaId:r||null}):e==="inline"?a.jsxs("p",{children:["Compare against"," ",a.jsx(v,{formulaId:r||null,formulaName:w}),"."]}):a.jsx(f,{formulaId:r||null,formulaName:w,children:a.jsx(b,{children:"Open recipe preview"})})})}const nr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:g()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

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
