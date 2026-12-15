import{j as a}from"./iframe-CABWBNJJ.js";/* empty css                      */import{u as d,q as l}from"./store-CawE1PCa.js";import{B as v}from"./button-BT0Sf77v.js";import{A as c}from"./autosave-status-D4Bh8Zw7.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BhW0ClXJ.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-CvyhspTb.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CQ5Nntrf.js";import"./createLucideIcon-nHkx2WRH.js";import"./scale-B4BsOgo8.js";import"./flask-conical-DZNYUTHH.js";import"./square-pen-B4HUN_KC.js";import"./index-BoQClq3p.js";import"./index-KTtcrzNB.js";import"./index-BnU8ud0Z.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B2ruP9xr.js";import"./useRender-DJrrL-5Q.js";import"./useRenderElement-B4OUdIAd.js";import"./Indicator-odCtiW4a.js";import"./cn-a2cGjBH1.js";import"./Button-CypmfD5F.js";import"./useButton-Cb1o8_Us.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-dXb7s1qA.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BuUaE-Oh.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-azsvAueC.js";import"./ReactStore-ayxdL-Ve.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-2RxhZprM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-TMGfJJei.js";import"./with-selector-C5gg8U4X.js";import"./FloatingRootStore-CCFuTK-2.js";import"./useOpenChangeComplete-Bnkl3SnV.js";import"./useAnimationFrame-D3a1iALx.js";import"./useOnMount-BKDzpr95.js";import"./useTimeout-ConwCPK_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ptGkVPVl.js";import"./store-B37ooUgI.js";import"./useValueAsRef-Cu0fAGb3.js";import"./useBaseUiId-CL3npbao.js";import"./safePolygon-Bql6VONy.js";import"./useFocus-DezC0KW5.js";import"./usePopupHandleStore-BDBRqwV5.js";import"./FloatingPortalLite-C4OzAQoG.js";import"./usePositioner-DbmJSybA.js";import"./DirectionContext-BGE9Fqoj.js";import"./ProxyLoader--E3I_UAh.js";import"./numeric-defaults-BeRM348_.js";import"./useTranslation-C9Jk6SVR.js";import"./circle-check-OzTeRFQL.js";import"./circle-alert-Dahxnm-L.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ht={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const _t=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,_t as __namedExportsOrder,Ht as default};
