import{j as e}from"./iframe-BPeajDLF.js";import{S as f,a as h,b as v,c as x,d as g,e as S,f as t,g as k}from"./select-MV261Lgu.js";import{i as L}from"./input-sizes-Ca1GUdUz.js";import{S as z}from"./sparkles-BWxZRMtq.js";import"./preload-helper-PPVm8Dsz.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-yg6KthW3.js";import"./createLucideIcon-CYtyuvSx.js";import"./floating-BNEmHnI0.js";import"./check-yZpLvehf.js";import"./SelectSeparator-BefuvboJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useRenderElement-D7Hz2IRQ.js";import"./ListboxSeparator-BrfwKjeL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./reason-parts-duFsaxk3.js";import"./useIsoLayoutEffect-DgIeVCz7.js";import"./FloatingRootStore-D0xu3179.js";import"./useOpenChangeComplete-C2mRIGpK.js";import"./index-CD7VrWgK.js";import"./index-DuvcFJ_V.js";import"./useAnimationFrame--53RfyRP.js";import"./useOnMount-BJMNwSX5.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BCN7IvD0.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-iqALJC9V.js";import"./with-selector-BVNEvIi4.js";import"./useTimeout-1N53RFpS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BB3V8fNI.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Bfizce93.js";import"./useValueAsRef-GF1bH2Yx.js";import"./useLabelableId-CTjl-fkh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BfLjVErn.js";import"./getPseudoElementBounds-LF_xcdx7.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BYZon5JU.js";import"./useOpenInteractionType-eh_fdkT1.js";import"./useTypeahead-CA53AC6b.js";import"./useButton-CskMvgoJ.js";import"./inertValue-B6DEv2Aa.js";import"./CompositeList-Cf9ihhyj.js";import"./useCompositeListItem-CmOLvwx4.js";import"./usePositioner-BnfYURNs.js";import"./DirectionContext-CbveLoDu.js";import"./useAnchoredPopupScrollLock-DRiBcorH.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-KXf-Q7SB.js";import"./composite-DrRmP47D.js";import"./CSPContext-CFKcJt2Q.js";const b=[{value:"apple",label:"Apple",description:"Crisp and sweet"},{value:"banana",label:"Banana",description:"Soft, high in potassium"},{value:"cherry",label:"Cherry",description:"Small stone fruit"},{value:"grape",label:"Grape",description:"Grows in bunches"},{value:"pear",label:"Pear",description:"Juicy, grainy flesh"}],w=[{value:"long",label:"Organic cold-pressed extra virgin olive oil from a single estate, harvested early in the season"},...Array.from({length:39},(r,a)=>({value:`ingredient-${a+1}`,label:`Ingredient ${a+1}`}))];function j({size:r,appearance:a,disabled:y,invalid:A,placeholder:G,defaultOpen:I,options:d,withDescriptions:O=!1}){const u=a==="ai-workspace";return e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(f,{items:d,disabled:y,defaultOpen:I,defaultValue:null,children:[e.jsx(h,{"aria-label":"Ingredient",size:r,appearance:a,leadingIcon:u?e.jsx(z,{}):void 0,showIndicator:!u,"aria-invalid":A||void 0,children:e.jsx(v,{placeholder:G})}),e.jsx(x,{children:d.map(s=>e.jsx(t,{value:s.value,description:O?s.description:void 0,children:s.label},s.value))})]})})})}const De={title:"Design System Package/Select",parameters:{layout:"fullscreen"},args:{size:"medium",appearance:"default",disabled:!1,invalid:!1,placeholder:"Pick a fruit",defaultOpen:!1,options:b},argTypes:{size:{control:"inline-radio",options:L},appearance:{control:"inline-radio",options:["default","ai","ai-workspace"]},disabled:{control:"boolean"},invalid:{control:"boolean"},placeholder:{control:"text"},defaultOpen:{table:{disable:!0}},options:{table:{disable:!0}}},render:r=>e.jsx(j,{...r})},i={},l={args:{defaultOpen:!0}},o={args:{appearance:"ai",size:"small",placeholder:"Agent"}},p={args:{appearance:"ai-workspace",size:"small",placeholder:"Agent"}},n={args:{defaultOpen:!0},render:r=>e.jsx(j,{...r,withDescriptions:!0})},c={args:{defaultOpen:!0,options:w,placeholder:"Pick one"}},m={render:({size:r})=>e.jsx("div",{className:"pf-select-story-frame",children:e.jsx("div",{className:"pf-select-story-field",children:e.jsxs(f,{defaultOpen:!0,defaultValue:"apple",items:b,children:[e.jsx(h,{"aria-label":"Ingredient",size:r,children:e.jsx(v,{})}),e.jsxs(x,{children:[e.jsxs(g,{children:[e.jsx(S,{children:"Fruit"}),e.jsx(t,{value:"apple",children:"Apple"}),e.jsx(t,{value:"pear",children:"Pear"})]}),e.jsx(k,{}),e.jsxs(g,{children:[e.jsx(S,{children:"Berries"}),e.jsx(t,{value:"cherry",children:"Cherry"}),e.jsx(t,{value:"grape",disabled:!0,children:"Grape"})]})]})]})})})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...l.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai",
    size: "small",
    placeholder: "Agent"
  }
}`,...o.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    appearance: "ai-workspace",
    size: "small",
    placeholder: "Agent"
  }
}`,...p.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  },
  render: args => <ExampleSelect {...args} withDescriptions />
}`,...n.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
    options: longList,
    placeholder: "Pick one"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: ({
    size
  }) => <div className="pf-select-story-frame">
      <div className="pf-select-story-field">
        <Select defaultOpen defaultValue="apple" items={fruits}>
          <SelectTrigger aria-label="Ingredient" size={size}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectGroupLabel>Fruit</SelectGroupLabel>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="pear">Pear</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>Berries</SelectGroupLabel>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape" disabled>
                Grape
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
}`,...m.parameters?.docs?.source}}};const Ve=["Playground","Open","AiAppearance","AiWorkspaceAppearance","WithDescription","LongList","WithGroups"];export{o as AiAppearance,p as AiWorkspaceAppearance,c as LongList,l as Open,i as Playground,n as WithDescription,m as WithGroups,Ve as __namedExportsOrder,De as default};
