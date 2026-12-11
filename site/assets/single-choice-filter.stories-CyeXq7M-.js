import{j as i,r as m}from"./iframe-Sl9476fi.js";import{S as l,F as p}from"./single-choice-filter-IzUygU_z.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D8F60OfM.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DcEMTeIS.js";import"./createLucideIcon-csgJm7aA.js";import"./AccordionPanel-IRoAZRt2.js";import"./useControlled-C24RHiaF.js";import"./useIsoLayoutEffect-CGYThbgP.js";import"./useRenderElement-iv3Q1r-a.js";import"./CompositeList-Dn9Gt_M-.js";import"./useCompositeListItem-BgRL93eK.js";import"./useBaseUiId-BxhNJ_sG.js";import"./reason-parts-B9pCebBR.js";import"./useCollapsiblePanel-B8Xve1GU.js";import"./useTransitionStatus-DKCQbbjj.js";import"./useAnimationFrame-B9gPQ5y8.js";import"./useOnMount-CAwUTtqz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DUX0OJzL.js";import"./useValueAsRef-CPUJB09u.js";import"./useOpenChangeComplete-BZ6dLph7.js";import"./index-DVjkwZ4X.js";import"./index-BEXdnYXz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CZCHCmN7.js";import"./RadioIndicator-CTH18HfV.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-DjYAspNy.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CwW_PyxB.js";import"./useSetFieldFocused-BiPr7spn.js";import"./useValueChanged-BbeQgevO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-BS2GWRGS.js";import"./useCompositeItem-DrPaiCe_.js";import"./FieldItemContext-DXJjK9rg.js";import"./useAriaLabelledBy-C1yUOBQq.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-Bwfu_hZs.js";/* empty css                 */import"./check-DGN7QU5k.js";import"./circle-BQThjkV8.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
